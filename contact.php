<?php
/**
 * ============================================================
 * CONTACT.PHP — Secure Contact Form Handler
 * ============================================================
 *
 * Handles POST requests from the portfolio contact form.
 * Uses PHPMailer with SMTP for reliable email delivery.
 *
 * Security features:
 * - CSRF token validation
 * - Honeypot spam trap
 * - Rate limiting (file-based)
 * - Input sanitization & validation
 * - Header injection protection
 * - Origin validation
 * - Maximum request size enforcement
 * - Server-side validation (never trust client)
 *
 * ============================================================
 */

declare(strict_types=1);

/* --------------------------------------------------------
 * 1. BOOTSTRAP
 * ------------------------------------------------------ */

/* Start session for CSRF tokens */
if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_secure'   => isset($_SERVER['HTTPS']),
        'cookie_samesite' => 'Strict',
        'use_strict_mode' => true,
    ]);
}

/* Set response headers */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

/* Load configuration */
$config = require __DIR__ . '/config/mail.php';

/* Load PHPMailer */
require __DIR__ . '/vendor/PHPMailer/src/Exception.php';
require __DIR__ . '/vendor/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/vendor/PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

/* --------------------------------------------------------
 * 2. UTILITY FUNCTIONS
 * ------------------------------------------------------ */

/**
 * Send a JSON response and terminate.
 */
function jsonResponse(bool $success, string $message, int $httpCode = 200): void
{
    http_response_code($httpCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Sanitize a string input: trim, strip tags, remove null bytes.
 */
function sanitizeInput(string $value): string
{
    $value = trim($value);
    $value = strip_tags($value);
    $value = str_replace("\0", '', $value);
    /* Prevent header injection */
    $value = str_replace(["\r", "\n"], '', $value);
    return $value;
}

/**
 * Sanitize message body: allow newlines but strip tags.
 */
function sanitizeMessage(string $value): string
{
    $value = trim($value);
    $value = strip_tags($value);
    $value = str_replace("\0", '', $value);
    return $value;
}

/**
 * Check for header injection attempts in a string.
 */
function hasHeaderInjection(string $value): bool
{
    return (bool) preg_match('/[\r\n]/', $value);
}

/**
 * Simple file-based rate limiter.
 * Returns true if the request should be blocked.
 */
function isRateLimited(string $ip, int $maxRequests, int $windowSeconds): bool
{
    $rateLimitDir = sys_get_temp_dir() . '/portfolio_rate_limit';
    if (!is_dir($rateLimitDir)) {
        @mkdir($rateLimitDir, 0700, true);
    }

    $file = $rateLimitDir . '/' . md5($ip) . '.json';
    $now = time();
    $data = ['requests' => [], 'blocked_until' => 0];

    if (file_exists($file)) {
        $content = @file_get_contents($file);
        if ($content !== false) {
            $decoded = json_decode($content, true);
            if (is_array($decoded)) {
                $data = $decoded;
            }
        }
    }

    /* Check if currently blocked */
    if (isset($data['blocked_until']) && $data['blocked_until'] > $now) {
        return true;
    }

    /* Filter out expired requests */
    $data['requests'] = array_filter(
        $data['requests'] ?? [],
        fn($timestamp) => ($now - $timestamp) < $windowSeconds
    );
    $data['requests'] = array_values($data['requests']);

    /* Check if limit exceeded */
    if (count($data['requests']) >= $maxRequests) {
        $data['blocked_until'] = $now + $windowSeconds;
        @file_put_contents($file, json_encode($data), LOCK_EX);
        return true;
    }

    /* Record this request */
    $data['requests'][] = $now;
    @file_put_contents($file, json_encode($data), LOCK_EX);
    return false;
}

/* --------------------------------------------------------
 * 3. CSRF TOKEN MANAGEMENT
 * ------------------------------------------------------ */

/**
 * Handle GET requests: generate and return a CSRF token.
 */
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $token = bin2hex(random_bytes(32));
    $_SESSION['csrf_token'] = $token;
    $_SESSION['csrf_token_time'] = time();

    echo json_encode([
        'success' => true,
        'csrf_token' => $token,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/* --------------------------------------------------------
 * 4. REQUEST VALIDATION
 * ------------------------------------------------------ */

/* Only accept POST */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(false, 'Method not allowed.', 405);
}

/* Check request size */
$requestSize = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($requestSize > $config['max_request_size']) {
    jsonResponse(false, 'Request too large.', 413);
}

/* Validate origin */
$origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
$originValid = false;
foreach ($config['allowed_origins'] as $allowed) {
    if (stripos($origin, $allowed) === 0) {
        $originValid = true;
        break;
    }
}
/* Allow same-origin requests without Origin header (direct form post) */
if (!$originValid && empty($origin)) {
    $originValid = true;
}
if (!$originValid) {
    jsonResponse(false, 'Invalid request origin.', 403);
}

/* Rate limiting */
$clientIp = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$clientIp = explode(',', $clientIp)[0]; /* Take first IP if behind proxy */
$clientIp = trim($clientIp);

if (isRateLimited($clientIp, $config['rate_limit_max'], $config['rate_limit_window'])) {
    jsonResponse(false, 'Too many requests. Please try again later.', 429);
}

/* --------------------------------------------------------
 * 5. PARSE INPUT
 * ------------------------------------------------------ */

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';

if (stripos($contentType, 'application/json') !== false) {
    $rawInput = file_get_contents('php://input');
    $input = json_decode($rawInput, true);
    if (!is_array($input)) {
        jsonResponse(false, 'Invalid JSON payload.', 400);
    }
} else {
    $input = $_POST;
}

/* --------------------------------------------------------
 * 6. HONEYPOT CHECK
 * ------------------------------------------------------ */

$honeypot = $input['website'] ?? '';
if (!empty(trim($honeypot))) {
    /* Bot detected — return fake success to not reveal the trap */
    jsonResponse(true, 'Your message has been sent successfully.');
}

/* --------------------------------------------------------
 * 7. CSRF VALIDATION
 * ------------------------------------------------------ */

$submittedToken = $input['csrf_token'] ?? '';
$sessionToken = $_SESSION['csrf_token'] ?? '';
$tokenTime = $_SESSION['csrf_token_time'] ?? 0;

if (empty($submittedToken) || !hash_equals($sessionToken, $submittedToken)) {
    jsonResponse(false, 'Security validation failed. Please refresh the page and try again.', 403);
}

/* Check token expiry */
if ((time() - $tokenTime) > $config['csrf_token_ttl']) {
    jsonResponse(false, 'Your session has expired. Please refresh the page and try again.', 403);
}

/* Invalidate used token (one-time use) */
unset($_SESSION['csrf_token'], $_SESSION['csrf_token_time']);

/* --------------------------------------------------------
 * 8. SERVER-SIDE VALIDATION
 * ------------------------------------------------------ */

$errors = [];

/* Name */
$name = sanitizeInput($input['name'] ?? '');
if (empty($name)) {
    $errors['name'] = 'Name is required.';
} elseif (mb_strlen($name) < 2) {
    $errors['name'] = 'Name must be at least 2 characters.';
} elseif (mb_strlen($name) > 100) {
    $errors['name'] = 'Name must not exceed 100 characters.';
} elseif (hasHeaderInjection($input['name'] ?? '')) {
    $errors['name'] = 'Name contains invalid characters.';
}

/* Email */
$email = sanitizeInput($input['email'] ?? '');
if (empty($email)) {
    $errors['email'] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
} elseif (mb_strlen($email) > 254) {
    $errors['email'] = 'Email address is too long.';
} elseif (hasHeaderInjection($input['email'] ?? '')) {
    $errors['email'] = 'Email contains invalid characters.';
}

/* Subject */
$subject = sanitizeInput($input['subject'] ?? '');
if (empty($subject)) {
    $errors['subject'] = 'Subject is required.';
} elseif (mb_strlen($subject) > 200) {
    $errors['subject'] = 'Subject must not exceed 200 characters.';
} elseif (hasHeaderInjection($input['subject'] ?? '')) {
    $errors['subject'] = 'Subject contains invalid characters.';
}

/* Message */
$message = sanitizeMessage($input['message'] ?? '');
if (empty($message)) {
    $errors['message'] = 'Message is required.';
} elseif (mb_strlen($message) < 10) {
    $errors['message'] = 'Message must be at least 10 characters.';
} elseif (mb_strlen($message) > 5000) {
    $errors['message'] = 'Message must not exceed 5000 characters.';
}

/* Return validation errors */
if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'success' => false,
        'message' => 'Please correct the errors below.',
        'errors'  => $errors,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/* --------------------------------------------------------
 * 9. BUILD & SEND EMAIL
 * ------------------------------------------------------ */

$now = new DateTime('now', new DateTimeZone('UTC'));
$dateFormatted = $now->format('F j, Y');
$timeFormatted = $now->format('g:i A T');
$userAgent = sanitizeInput($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown');
$siteUrl = (isset($_SERVER['HTTPS']) ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost');

/* HTML email body */
$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#0a192f;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a192f;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#112240;border-radius:12px;border:1px solid rgba(100,255,218,0.1);overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#64ffda,#38bdf8);padding:24px 32px;">
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#0a192f;">New Contact Form Submission</h1>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(100,255,218,0.08);">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8892b0;">Name</p>
                    <p style="margin:0;font-size:16px;color:#e6f1ff;font-weight:600;">{$name}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(100,255,218,0.08);">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8892b0;">Email</p>
                    <p style="margin:0;font-size:16px;color:#64ffda;"><a href="mailto:{$email}" style="color:#64ffda;text-decoration:none;">{$email}</a></p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(100,255,218,0.08);">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8892b0;">Subject</p>
                    <p style="margin:0;font-size:16px;color:#e6f1ff;">{$subject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(100,255,218,0.08);">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8892b0;">Message</p>
                    <p style="margin:0;font-size:14px;color:#a8b2d1;line-height:1.7;white-space:pre-wrap;">{$message}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:#0a192f;border-top:1px solid rgba(100,255,218,0.08);">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:11px;color:#606a86;">
                <tr><td style="padding:2px 0;">Date: {$dateFormatted}</td></tr>
                <tr><td style="padding:2px 0;">Time: {$timeFormatted}</td></tr>
                <tr><td style="padding:2px 0;">IP: {$clientIp}</td></tr>
                <tr><td style="padding:2px 0;">User Agent: {$userAgent}</td></tr>
                <tr><td style="padding:2px 0;">Website: {$siteUrl}</td></tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

/* Plain text version */
$plainBody = <<<TEXT
New Contact Form Submission
============================

Name:    {$name}
Email:   {$email}
Subject: {$subject}

Message:
{$message}

----------------------------
Date:       {$dateFormatted}
Time:       {$timeFormatted}
IP:         {$clientIp}
User Agent: {$userAgent}
Website:    {$siteUrl}
TEXT;

/* Send via PHPMailer */
try {
    $mail = new PHPMailer(true);

    /* SMTP configuration */
    $mail->isSMTP();
    $mail->Host       = $config['smtp_host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['smtp_username'];
    $mail->Password   = $config['smtp_password'];
    $mail->Port       = $config['smtp_port'];
    $mail->CharSet    = PHPMailer::CHARSET_UTF8;
    $mail->XMailer    = ' '; /* Hide X-Mailer header */

    /* Set encryption */
    if ($config['smtp_encryption'] === 'tls') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    } elseif ($config['smtp_encryption'] === 'ssl') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    }

    /* Addresses */
    $mail->setFrom($config['sender_email'], $config['sender_name']);
    $mail->addAddress($config['recipient_email']);
    $mail->addReplyTo($email, $name);

    /* Content */
    $mail->isHTML(true);
    $mail->Subject = "New Contact Form Submission: {$subject}";
    $mail->Body    = $htmlBody;
    $mail->AltBody = $plainBody;

    $mail->send();

    jsonResponse(true, 'Your message has been sent successfully.');

} catch (Exception $e) {
    /* Log error server-side, don't expose details to client */
    error_log('Contact form mail error: ' . $e->getMessage());
    jsonResponse(false, 'Unable to send message. Please try again later.', 500);
}

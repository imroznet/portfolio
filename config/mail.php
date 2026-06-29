<?php
/**
 * ============================================================
 * MAIL CONFIGURATION
 * ============================================================
 *
 * SMTP credentials and email settings.
 * Keep this file outside the web root in production,
 * or protect it with .htaccess (included).
 *
 * NEVER commit real credentials to version control.
 * Use environment variables or a .env file in production.
 *
 * ============================================================
 */

return [
    /*
     * SMTP Server Settings
     */
    'smtp_host'       => 'mail.ahmad.bd',        // SMTP server hostname
    'smtp_port'       => 465,                      // SMTP port (587 for TLS, 465 for SSL)
    'smtp_username'   => 'imroz@ahmad.bd',   // SMTP login username
    'smtp_password'   => ';ybW^Rs3dw1t39oH',      // SMTP password or App Password
    'smtp_encryption' => 'ssl',                    // 'tls' or 'ssl'

    /*
     * Email Addresses
     */
    'recipient_email' => 'imroz.net@gmail.com',   // Where contact form emails are delivered
    'sender_email'    => 'imroz@ahmad.bd', // "From" address shown in emails
    'sender_name'     => 'Portfolio Contact Form', // "From" name shown in emails

    /*
     * Security Settings
     */
    'allowed_origins' => [                         // Allowed request origins (CORS)
        'https://imroz.ahmad.bd',
        'https://www.imroz.ahmad.bd',
        'http://localhost',                        // Remove in production
    ],
    'rate_limit_max'    => 100,                      // Max submissions per window
    'rate_limit_window' => 60,                   // Rate limit window in seconds (1 hour)
    'max_request_size'  => 10240,                  // Max request body size in bytes (10 KB)

    /*
     * CSRF Token Settings
     */
    'csrf_token_name' => 'csrf_token',             // Name of the CSRF token field
    'csrf_token_ttl'  => 3600,                     // Token validity in seconds (1 hour)
];

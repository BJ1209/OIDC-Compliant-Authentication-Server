interface EmailTemplate {
  subject: string;
  text: string;
  html: string;
}

interface VerificationEmailData {
  firstName: string;
  email: string;
  code: string; // 6-8 digit code
  appName?: string;
  expiryMinutes?: number; // e.g., 5 (minutes)
}

/**
 * Email verification code template (like GitHub)
 * Replace placeholders with actual values:
 * - {{firstName}} - User's first name
 * - {{code}} - 6-8 digit verification code
 * - {{appName}} - Application name
 * - {{expiryMinutes}} - Code expiry time in minutes
 */
export const verificationCodeEmailTemplate = (data: VerificationEmailData): EmailTemplate => {
  const {
    firstName,
    code,
    appName = 'Auth Service',
    expiryMinutes = 5
  } = data;

  const subject = `Your ${appName} verification code is ${code}`;

  const text = `
Welcome to ${appName}, ${firstName}!

Your verification code is: ${code}

This code will expire in ${expiryMinutes} minutes.

Do not share this code with anyone. ${appName} staff will never ask for it.

If you didn't create this account, please ignore this email.

Best regards,
${appName} Team
  `.trim();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f9fafb;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f9fafb;
    }
    .email-wrapper {
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #1e3a8a 0%, #0f766e 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
    }
    .content {
      padding: 30px;
    }
    .greeting {
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 10px;
    }
    .message {
      color: #6b7280;
      font-size: 14px;
      margin-bottom: 30px;
      line-height: 1.8;
    }
    .code-box {
      background: #f3f4f6;
      border: 2px solid #3b82f6;
      border-radius: 8px;
      padding: 30px;
      margin-bottom: 30px;
      text-align: center;
    }
    .code-box p {
      margin: 0 0 15px 0;
      color: #6b7280;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    .code {
      font-size: 48px;
      font-weight: 700;
      color: #1e3a8a;
      letter-spacing: 8px;
      font-family: 'Courier New', monospace;
      margin: 0;
      word-break: break-all;
    }
    .code-copy {
      font-size: 12px;
      color: #9ca3af;
      margin-top: 15px;
      font-style: italic;
    }
    .expiry-notice {
      background: #fef3c7;
      border: 1px solid #fcd34d;
      border-left: 4px solid #f59e0b;
      padding: 12px;
      border-radius: 6px;
      font-size: 13px;
      color: #92400e;
      margin-bottom: 20px;
    }
    .expiry-notice strong {
      display: block;
      margin-bottom: 5px;
    }
    .security-warning {
      background: #ede9fe;
      border: 1px solid #ddd6fe;
      border-left: 4px solid #8b5cf6;
      padding: 12px;
      border-radius: 6px;
      font-size: 13px;
      color: #6d28d9;
      margin-bottom: 20px;
    }
    .security-warning strong {
      display: block;
      margin-bottom: 5px;
    }
    .help-text {
      font-size: 13px;
      color: #6b7280;
      margin-top: 15px;
      line-height: 1.6;
    }
    .footer {
      background: #f9fafb;
      padding: 20px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
    .footer p {
      margin: 5px 0;
    }
    .divider {
      border: 0;
      border-top: 1px solid #e5e7eb;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="email-wrapper">
      <div class="header">
        <h1>🔐 Verify Your Email</h1>
      </div>

      <div class="content">
        <p class="greeting">Welcome to ${appName}, ${firstName}!</p>

        <p class="message">
          Thank you for signing up. To complete your registration, please verify your email address using the code below.
        </p>

        <div class="code-box">
          <p>Your verification code</p>
          <p class="code">${code}</p>
          <p class="code-copy">Enter this code to verify your email</p>
        </div>

        <div class="expiry-notice">
          <strong>⏰ Code expires in ${expiryMinutes} minutes</strong>
          Make sure to enter this code before it expires.
        </div>

        <div class="security-warning">
          <strong>🔒 Security Reminder</strong>
          Never share this code with anyone. ${appName} staff will never ask for it.
        </div>

        <p class="help-text">
          <strong>Didn't create this account?</strong><br>
          If you didn't sign up for ${appName}, please disregard this email. Your email will remain unverified.
        </p>

        <hr class="divider">

        <p class="help-text">
          <strong>Need help?</strong><br>
          If you have any questions or need assistance, please don't hesitate to contact our support team.
        </p>
      </div>

      <div class="footer">
        <p><strong>${appName}</strong></p>
        <p>© ${new Date().getFullYear()} ${appName}. All rights reserved.</p>
        <p><em>This is an automated email, please do not reply directly.</em></p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  return {
    subject,
    text,
    html
  };
};

/**
 * Password reset code email template
 * Replace placeholders with actual values:
 * - {{firstName}} - User's first name
 * - {{code}} - 6-8 digit reset code
 * - {{appName}} - Application name
 * - {{expiryMinutes}} - Code expiry time in minutes
 */
export const passwordResetCodeEmailTemplate = (data: {
  firstName: string;
  code: string;
  appName?: string;
  expiryMinutes?: number;
}): EmailTemplate => {
  const {
    firstName,
    code,
    appName = 'Auth Service',
    expiryMinutes = 5
  } = data;

  const subject = `Your ${appName} password reset code is ${code}`;

  const text = `
Hi ${firstName},

We received a request to reset your password for your ${appName} account.

Your password reset code is: ${code}

This code will expire in ${expiryMinutes} minutes.

Do not share this code with anyone. ${appName} staff will never ask for it.

If you didn't request a password reset, please ignore this email and your password will remain unchanged.

Best regards,
${appName} Team
  `.trim();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f9fafb;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f9fafb;
    }
    .email-wrapper {
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
    }
    .content {
      padding: 30px;
    }
    .greeting {
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 10px;
    }
    .message {
      color: #6b7280;
      font-size: 14px;
      margin-bottom: 30px;
      line-height: 1.8;
    }
    .code-box {
      background: #fef2f2;
      border: 2px solid #dc2626;
      border-radius: 8px;
      padding: 30px;
      margin-bottom: 30px;
      text-align: center;
    }
    .code-box p {
      margin: 0 0 15px 0;
      color: #6b7280;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    .code {
      font-size: 48px;
      font-weight: 700;
      color: #dc2626;
      letter-spacing: 8px;
      font-family: 'Courier New', monospace;
      margin: 0;
      word-break: break-all;
    }
    .code-copy {
      font-size: 12px;
      color: #9ca3af;
      margin-top: 15px;
      font-style: italic;
    }
    .expiry-notice {
      background: #fee2e2;
      border: 1px solid #fecaca;
      border-left: 4px solid #dc2626;
      padding: 12px;
      border-radius: 6px;
      font-size: 13px;
      color: #991b1b;
      margin-bottom: 20px;
    }
    .expiry-notice strong {
      display: block;
      margin-bottom: 5px;
    }
    .security-warning {
      background: #fee2e2;
      border: 1px solid #fecaca;
      border-left: 4px solid #dc2626;
      padding: 12px;
      border-radius: 6px;
      font-size: 13px;
      color: #991b1b;
      margin-bottom: 20px;
    }
    .security-warning strong {
      display: block;
      margin-bottom: 5px;
    }
    .help-text {
      font-size: 13px;
      color: #6b7280;
      margin-top: 15px;
      line-height: 1.6;
    }
    .footer {
      background: #f9fafb;
      padding: 20px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
    .footer p {
      margin: 5px 0;
    }
    .divider {
      border: 0;
      border-top: 1px solid #e5e7eb;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="email-wrapper">
      <div class="header">
        <h1>🔑 Password Reset Code</h1>
      </div>

      <div class="content">
        <p class="greeting">Hi ${firstName},</p>

        <p class="message">
          We received a request to reset the password for your ${appName} account.
          Use the code below to create a new password.
        </p>

        <div class="code-box">
          <p>Your password reset code</p>
          <p class="code">${code}</p>
          <p class="code-copy">Enter this code to reset your password</p>
        </div>

        <div class="expiry-notice">
          <strong>⏰ Code expires in ${expiryMinutes} minutes</strong>
          Make sure to use this code before it expires.
        </div>

        <div class="security-warning">
          <strong>🔒 Security Reminder</strong>
          Never share this code with anyone. ${appName} staff will never ask for it.
        </div>

        <p class="help-text">
          <strong>Didn't request this?</strong><br>
          If you didn't request a password reset, please ignore this email. Your password will remain unchanged.
          If you believe your account is compromised, please contact us immediately.
        </p>

        <hr class="divider">

        <p class="help-text">
          <strong>Still need help?</strong><br>
          If you have any questions or concerns, please don't hesitate to reach out to our support team.
        </p>
      </div>

      <div class="footer">
        <p><strong>${appName}</strong></p>
        <p>© ${new Date().getFullYear()} ${appName}. All rights reserved.</p>
        <p><em>This is an automated email, please do not reply directly.</em></p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  return {
    subject,
    text,
    html
  };
};


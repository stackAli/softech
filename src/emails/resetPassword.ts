export function resetPasswordEmail({ resetUrl }: { resetUrl: string }) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <h1 style="font-size: 22px; margin-bottom: 8px;">Reset your password</h1>
      <p>Someone asked to reset the password for your Society Events account.</p>

      <p>
        <a href="${resetUrl}"
           style="display: inline-block; background: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none;">
          Choose a new password
        </a>
      </p>

      <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">
        This link expires in 1 hour. If you didn't ask for this, you can ignore this email and your password stays the same.
      </p>
    </div>
  `;
}
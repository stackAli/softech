type Props = {
  email: string;
  loginUrl: string;
};

export function passwordChangedEmail({ email, loginUrl }: Props) {
  const time = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <h1 style="font-size: 22px; margin-bottom: 8px;">Your password was changed</h1>
      <p>The password for <strong>${email}</strong> was changed on <strong>${time}</strong>.</p>

      <p>
        <a href="${loginUrl}"
           style="display: inline-block; background: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none;">
          Log in
        </a>
      </p>

      <p style="background: #fef2f2; color: #991b1b; padding: 12px; border-radius: 8px; font-size: 14px;">
        <strong>Didn't do this?</strong> Contact your Admin or HR immediately so they can secure your account.
      </p>
    </div>
  `;
}
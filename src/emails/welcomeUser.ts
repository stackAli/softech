const roleLabels: Record<string, string> = {
  admin: "Admin",
  hr: "HR",
  editor: "Editor",
  employee: "Employee",
};

type Props = {
  email: string;
  role: string;
  setPasswordUrl: string;
};

export function welcomeUserEmail({ email, role, setPasswordUrl }: Props) {
  const roleLabel = roleLabels[role] ?? role;

  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <h1 style="font-size: 22px; margin-bottom: 8px;">Welcome to Society Events</h1>
      <p>An account has been created for you.</p>

      <table style="margin: 16px 0; border-collapse: collapse;">
        <tr>
          <td style="padding: 4px 16px 4px 0; color: #6b7280;">Email</td>
          <td style="padding: 4px 0;"><strong>${email}</strong></td>
        </tr>
        <tr>
          <td style="padding: 4px 16px 4px 0; color: #6b7280;">Role</td>
          <td style="padding: 4px 0;"><strong>${roleLabel}</strong></td>
        </tr>
      </table>

      <p>Click below to choose your password. This link expires in 7 days.</p>

      <p>
        <a href="${setPasswordUrl}"
           style="display: inline-block; background: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none;">
          Set your password
        </a>
      </p>

      <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">
        If you weren't expecting this, you can ignore this email.
      </p>
    </div>
  `;
}
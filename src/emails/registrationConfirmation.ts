const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char];
  });

type Props = {
  name: string;
  eventTitle: string;
  eventDate: string;
  venue: string;
  eventUrl: string;
};

export function registrationConfirmationEmail({
  name,
  eventTitle,
  eventDate,
  venue,
  eventUrl,
}: Props) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <h1 style="font-size: 22px; margin-bottom: 8px;">You're registered!</h1>
      <p>Hi ${escapeHtml(name)},</p>
      <p>Your spot for <strong>${escapeHtml(eventTitle)}</strong> is confirmed.</p>

      <table style="margin: 16px 0; border-collapse: collapse;">
        <tr>
          <td style="padding: 4px 16px 4px 0; color: #6b7280;">When</td>
          <td style="padding: 4px 0;"><strong>${escapeHtml(eventDate)}</strong></td>
        </tr>
        <tr>
          <td style="padding: 4px 16px 4px 0; color: #6b7280;">Where</td>
          <td style="padding: 4px 0;"><strong>${escapeHtml(venue)}</strong></td>
        </tr>
      </table>

      <p>
        <a href="${eventUrl}"
           style="display: inline-block; background: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none;">
          View event details
        </a>
      </p>

      <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">
        If you didn't sign up for this event, you can ignore this email.
      </p>
    </div>
  `;
}
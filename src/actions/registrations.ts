"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { registrationConfirmationEmail } from "@/emails/registrationConfirmation";
import { formatDate } from "@/lib/formatDate";

export type RegisterState = {
  status: "idle" | "success" | "error";
  message: string;
  fields?: { name: string; email: string; rollNumber: string };
};

export async function registerForEvent(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const eventId = Number(formData.get("eventId"));
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const rollNumber = String(formData.get("rollNumber") ?? "").trim().toUpperCase();

  const fields = { name, email, rollNumber };

  if (!eventId || !name || !email || !rollNumber) {
    return { status: "error", message: "Please fill in all fields.", fields };
  }

  const payload = await getPayload({ config });

  const event = await payload
    .findByID({ collection: "events", id: eventId })
    .catch(() => null);

  if (!event) {
    return { status: "error", message: "This event does not exist.", fields };
  }

  if (!event.registrationOpen) {
    return { status: "error", message: "Registration for this event is closed.", fields };
  }

  const existing = await payload.find({
    collection: "registrations",
    where: {
      and: [{ event: { equals: eventId } }, { email: { equals: email } }],
    },
    limit: 1,
  });

  if (existing.totalDocs > 0) {
    return {
      status: "error",
      message: "This email is already registered for this event.",
      fields,
    };
  }

  await payload.create({
    collection: "registrations",
    data: { name, email, rollNumber, event: eventId },
  });

  try {
    await payload.sendEmail({
      to: email,
      subject: `You're registered: ${event.title}`,
      html: registrationConfirmationEmail({
        name,
        eventTitle: event.title,
        eventDate: formatDate(event.date),
        venue: event.venue,
        eventUrl: `${process.env.SITE_URL}/events/${event.slug}`,
      }),
    });
  } catch (err) {
    payload.logger.error({ err }, "Failed to send registration email");
  }

  return {
    status: "success",
    message: `You're registered for ${event.title}! Check your email for confirmation.`,
  };
}
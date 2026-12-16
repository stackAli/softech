import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { formatDate } from "@/lib/formatDate";
import RegisterForm from "@/components/RegisterForm";

const getEvent = cache(async (slug: string) => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "events",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  });
  return docs[0] ?? null;
});

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  return { title: event?.title ?? "Event not found" };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  const image =
    event.coverImage && typeof event.coverImage === "object" ? event.coverImage : null;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← All events
      </Link>

      {image?.url && (
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <header className="space-y-3">
        <h1 className="text-4xl font-bold">{event.title}</h1>
        <p className="text-gray-600">
          {formatDate(event.date)} · {event.venue}
        </p>
        {event.registrationOpen ? (
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            Registration open
          </span>
        ) : (
          <span className="inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-600">
            Registration closed
          </span>
        )}
      </header>

      {event.description && (
        <div className="prose max-w-none">
          <RichText data={event.description} />
        </div>
      )}
      {event.registrationOpen && <RegisterForm eventId={event.id} />}
    </article>
  );
}
import Link from "next/link";
import Image from "next/image";
import type { Event } from "@/payload-types";
import { formatDate } from "@/lib/formatDate";

export default function EventCard({ event }: { event: Event }) {
  const image =
    event.coverImage && typeof event.coverImage === "object" ? event.coverImage : null;

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-video bg-gray-100">
        {image?.url && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <div className="space-y-1 p-4">
        <p className="text-sm font-medium text-blue-600">{formatDate(event.date)}</p>
        <h2 className="text-lg font-semibold">{event.title}</h2>
        <p className="text-sm text-gray-500">{event.venue}</p>
      </div>
    </Link>
  );
}
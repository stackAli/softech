import { getPayload } from "payload";
import config from "@payload-config";
import EventCard from "@/components/EventCard";

export default async function HomePage() {
  const payload = await getPayload({ config });

  const { docs: events } = await payload.find({
    collection: "events",
    where: {
      date: { greater_than_equal: new Date().toISOString() },
    },
    sort: "date",
    depth: 1,
  });

  return (
    <div className="space-y-8">
      <section className="space-y-2 py-8">
        <h1 className="text-4xl font-bold">Upcoming Events</h1>
        <p className="text-gray-500">Workshops, hackathons and talks. Click an event for details.</p>
      </section>

      {events.length === 0 ? (
        <p className="text-gray-500">No upcoming events yet. Check back soon.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
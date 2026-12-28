"use client";
import Link from "next/link";
import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useGetProfileQuery } from "@/redux/features/auth/authApi";
import { useGetEventsQuery } from "@/redux/features/events/eventsApi";
import { formatDateTime } from "@/utils/format";

export default function EventsPage() {
  const { data: events, error, isFetching, refetch } = useGetEventsQuery();
  const { data: user } = useGetProfileQuery();
  const isOrganizer = user?.role === "organizer";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{isOrganizer ? "Your events" : "Events"}</h1>
      {!events && !error && <Loading item={2} line={3} />}
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {events?.length === 0 && <p>There are no events yet.</p>}
      <ul className="grid gap-4 md:grid-cols-2">
        {events?.map((event) => (
          <li key={event.id}>
            <Link
              href={isOrganizer ? `/events/${event.id}/sales` : `/events/${event.id}`}
              className="block space-y-1 rounded-md border border-gray-400 p-4 hover:border-brand hover:bg-purple-50"
            >
              <h2 className="text-lg font-semibold text-brand">{event.name}</h2>
              <p>{formatDateTime(event.startsAt)}</p>
              <p className="text-gray-700">{event.venue}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import BookingList from "@/Components/Sales/BookingList";
import DailySales from "@/Components/Sales/DailySales";
import DateRangeForm from "@/Components/Sales/DateRangeForm";
import PaymentProblems from "@/Components/Sales/PaymentProblems";
import SectionSales from "@/Components/Sales/SectionSales";
import { useGetEventsQuery } from "@/redux/features/events/eventsApi";
import { formatDateTime, getDhakaDay } from "@/utils/format";

const DEFAULT_DAYS = 30;

export default function SalesPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const router = useRouter();
  const params = useSearchParams();
  const { data: events } = useGetEventsQuery();
  const event = events?.find(({ id }) => id === eventId);

  // In the address, so a refresh or a shared link shows the same days
  const range = {
    from: params.get("from") ?? getDhakaDay(1 - DEFAULT_DAYS),
    to: params.get("to") ?? getDhakaDay(),
  };
  const rangeKey = `${range.from} ${range.to}`;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Sales{event && `: ${event.name}`}</h1>
        {event && <p>{formatDateTime(event.startsAt)}</p>}
        <Link href={`/events/${eventId}`} className="text-blue-800 underline">
          Seat map
        </Link>
      </div>
      <DateRangeForm
        key={rangeKey}
        range={range}
        onChange={({ from, to }) => router.replace(`/events/${eventId}/sales?from=${from}&to=${to}`)}
      />
      <DailySales eventId={eventId} range={range} />
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <SectionSales eventId={eventId} range={range} />
        <PaymentProblems eventId={eventId} />
      </div>
      <BookingList key={`list ${rangeKey}`} eventId={eventId} range={range} />
    </div>
  );
}

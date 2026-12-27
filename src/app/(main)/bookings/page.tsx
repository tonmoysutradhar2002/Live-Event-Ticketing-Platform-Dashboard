"use client";
import Link from "next/link";
import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useGetBookingsQuery, type Booking } from "@/redux/features/bookings/bookingsApi";
import { formatDateTime, formatMoney } from "@/utils/format";

const statusTexts = {
  HELD: "Waiting for your payment",
  PAID: "Paid",
  EXPIRED: "Not paid in time",
  CANCELLED: "Cancelled",
};

const getStatusText = ({ status, seats }: Booking) => {
  const cancelled = seats.filter((seat) => seat.refund).length;
  return status === "PAID" && cancelled > 0
    ? `Paid, ${cancelled} of ${seats.length} seats cancelled`
    : statusTexts[status];
};

export default function BookingsPage() {
  const { data: bookings, error, isFetching, refetch } = useGetBookingsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">My bookings</h1>
      {!bookings && !error && <Loading item={3} line={3} />}
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {bookings?.length === 0 && (
        <p>
          You have no bookings yet.{" "}
          <Link href="/" className="font-semibold text-blue-800 underline">
            Choose an event
          </Link>
        </p>
      )}
      <ul className="space-y-4">
        {bookings?.map((booking) => (
          <li key={booking.id}>
            <Link
              href={`/bookings/${booking.id}`}
              className="block space-y-1 rounded-md border border-gray-400 p-4 hover:border-brand hover:bg-purple-50"
            >
              <h2 className="text-lg font-semibold text-brand">{booking.event.name}</h2>
              <p>{formatDateTime(booking.event.startsAt)}</p>
              <p>Seats: {booking.seats.map((seat) => seat.name).join(", ")}</p>
              <p className="flex justify-between gap-4 font-semibold">
                <span>{getStatusText(booking)}</span>
                <span className="shrink-0">{formatMoney(booking.price.payable)}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

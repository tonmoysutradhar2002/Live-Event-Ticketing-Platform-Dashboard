"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import BookingStatus from "@/Components/Booking/BookingStatus";
import CancelSeats from "@/Components/Booking/CancelSeats";
import Checkout from "@/Components/Booking/Checkout";
import PriceBreakdown from "@/Components/Booking/PriceBreakdown";
import SeatList from "@/Components/Booking/SeatList";
import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useSecondsLeft } from "@/hooks/useSecondsLeft";
import { useGetBookingQuery, type Booking } from "@/redux/features/bookings/bookingsApi";
import { formatDateTime } from "@/utils/format";

const POLL_MS = 2000;

// The payment and the tickets are confirmed in the background, so ask again until nothing is open
const isWaiting = ({ status, seats, payments }: Booking) =>
  status === "HELD" ||
  (status === "EXPIRED" && payments[0]?.status === "PENDING") ||
  (status === "PAID" && seats.some((seat) => !seat.ticketCode && !seat.refund));

type BookingDetailsProps = { booking: Booking; serverTime: string; receivedAt: number; isUpdating: boolean; onUpdate: () => void };

const BookingDetails = ({ booking, serverTime, receivedAt, isUpdating, onUpdate }: BookingDetailsProps) => {
  const secondsLeft = useSecondsLeft(booking.expiresAt, serverTime, receivedAt);
  // At zero the hold is over, also when the next answer of the server is not here yet
  const status = booking.status === "HELD" && secondsLeft === 0 ? "EXPIRED" : booking.status;
  const current = { ...booking, status };

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Link href="/bookings" className="text-blue-800 underline">
        My bookings
      </Link>
      <div>
        <h1 className="text-2xl font-bold">{booking.event.name}</h1>
        <p>{formatDateTime(booking.event.startsAt)}</p>
      </div>
      <BookingStatus booking={current} />
      {status === "HELD" && <Checkout booking={booking} secondsLeft={secondsLeft} />}
      <SeatList booking={current} />
      <PriceBreakdown price={booking.price} coupon={booking.coupon} />
      {status === "PAID" && <CancelSeats booking={booking} isUpdating={isUpdating} onOpen={onUpdate} />}
    </div>
  );
};

export default function BookingPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [pollingInterval, setPollingInterval] = useState(POLL_MS);
  const { data, error, isFetching, refetch, fulfilledTimeStamp } = useGetBookingQuery(bookingId, {
    pollingInterval,
    refetchOnMountOrArgChange: true,
  });

  const wantedInterval = data && isWaiting(data.booking) ? POLL_MS : 0;
  if (pollingInterval !== wantedInterval) {
    setPollingInterval(wantedInterval);
  }

  return (
    <div className="space-y-4">
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {data && fulfilledTimeStamp && (
        <BookingDetails
          booking={data.booking}
          serverTime={data.serverTime}
          receivedAt={fulfilledTimeStamp}
          isUpdating={isFetching}
          onUpdate={refetch}
        />
      )}
      {!data && !error && <Loading item={3} line={3} />}
    </div>
  );
}

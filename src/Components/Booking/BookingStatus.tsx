import Link from "next/link";
import Alert from "@/Components/Form/Alert";
import type { Booking } from "@/redux/features/bookings/bookingsApi";

// Tells the customer what happened to the booking and what to do now
const BookingStatus = ({ booking }: { booking: Booking }) => {
  const { status, event, payments } = booking;
  const payment = payments[0]?.status;

  if (status === "PAID") {
    return <Alert type="success">Your payment is confirmed. The seats are yours.</Alert>;
  }
  if (status === "CANCELLED") {
    return <Alert type="success">This booking is cancelled.</Alert>;
  }
  if (payment === "MISMATCH") {
    return <Alert>We received a wrong amount, so the booking is not confirmed. The organizer can see the payment.</Alert>;
  }
  if (status === "HELD") {
    if (payment === "FAILED") {
      return <Alert>The payment failed. Your seats are still held, so you can try again.</Alert>;
    }
    return payment === "PENDING" ? (
      <p role="status" className="rounded-md border border-blue-800 bg-blue-50 p-3 text-blue-900">
        Have you paid? Then we are waiting for the confirmation. This page updates by itself.
      </p>
    ) : null;
  }

  return (
    <Alert>
      <p className="font-semibold">The time to pay is over, so the seats went back on sale.</p>
      {payment === "REFUND_DUE" && (
        <p>Your payment came too late and somebody else has the seats now. You get the full amount back.</p>
      )}
      {payment === "PENDING" && (
        <p>
          Have you paid already? Then wait here for the confirmation. If the seats are still free you get them, otherwise
          you get your money back.
        </p>
      )}
      {payment !== "REFUND_DUE" && payment !== "PENDING" && <p>You did not pay anything.</p>}
      <Link href={`/events/${event.id}`} className="font-semibold underline">
        Choose seats again
      </Link>
    </Alert>
  );
};

export default BookingStatus;

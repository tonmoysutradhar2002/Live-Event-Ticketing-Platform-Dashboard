import type { Booking } from "@/redux/features/bookings/bookingsApi";
import { formatMoney } from "@/utils/format";

const SeatList = ({ booking }: { booking: Booking }) => (
  <section aria-labelledby="seats-title" className="rounded-md border border-gray-400 p-4">
    <h2 id="seats-title" className="mb-2 text-lg font-semibold">
      Seats
    </h2>
    <ul className="divide-y divide-gray-300">
      {booking.seats.map((seat) => (
        <li key={seat.id} className="py-2">
          <p className="flex justify-between gap-4">
            <span className="font-semibold">{seat.name}</span>
            <span className="tabular-nums">{formatMoney(seat.price, 2)}</span>
          </p>
          {booking.status === "PAID" && !seat.refund && (
            <p className="break-all text-sm text-gray-700">
              {seat.ticketCode ? `Ticket: ${seat.ticketCode}` : "Your ticket is being made..."}
            </p>
          )}
          {seat.refund && (
            <p className="text-sm text-gray-700">
              Cancelled. Refund: {formatMoney(seat.refund.amount, 2)} ({seat.refund.percentBps / 100}%)
            </p>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default SeatList;

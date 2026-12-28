import { useState, type FormEvent } from "react";
import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import TextField from "@/Components/Form/TextField";
import { useGetSalesQuery, type DateRange } from "@/redux/features/reports/reportsApi";
import { formatMoney, formatShortDateTime } from "@/utils/format";
import { getField } from "@/utils/forms";
import Card from "./Card";

const buttonStyle = "rounded-md border border-brand px-4 py-2 font-semibold text-brand disabled:opacity-50";

const BookingList = ({ eventId, range }: { eventId: string; range: DateRange }) => {
  const [filters, setFilters] = useState({ email: "", status: "" });
  // The last booking of every page before this one, so "Previous" knows the way back
  const [cursors, setCursors] = useState<string[]>([]);
  const { currentData, error, isFetching, refetch } = useGetSalesQuery(
    { eventId, range, ...filters, after: cursors[cursors.length - 1] ?? "" },
    { refetchOnMountOrArgChange: true }
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFilters({ email: getField(form, "email").trim(), status: getField(form, "status") });
    setCursors([]);
  };

  const next = currentData?.next;

  return (
    <Card title="Bookings">
      <form onSubmit={handleSubmit} role="search" className="grid gap-3 sm:flex sm:items-end">
        <TextField label="Customer email" name="email" type="text" inputMode="email" required={false} maxLength={200} />
        <div>
          <label htmlFor="status" className="font-semibold">
            Status
          </label>
          <select id="status" name="status" className="mt-1 block w-full rounded-md border border-gray-500 bg-white p-3">
            <option value="">All</option>
            <option value="PAID">Paid</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
        <button type="submit" className="rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-purple-950">
          Search
        </button>
      </form>

      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {!currentData && !error && <Loading item={3} line={2} />}
      {currentData?.bookings.length === 0 && <p role="status">No bookings found.</p>}
      <ul className="divide-y divide-gray-300">
        {currentData?.bookings.map((booking) => (
          <li key={booking.id} className="py-3 sm:flex sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className="break-all font-semibold">{booking.email}</p>
              <p className="text-sm text-gray-700">
                {formatShortDateTime(booking.paidAt)}
                {booking.coupon && `, coupon ${booking.coupon}`}
              </p>
              <p>Seats: {booking.seats.join(", ")}</p>
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="font-semibold tabular-nums">{formatMoney(booking.payable)}</p>
              <p>{booking.status === "PAID" ? "Paid" : "Cancelled"}</p>
              {booking.refunds > 0 && (
                <p className="text-sm tabular-nums text-gray-700">Refund {formatMoney(booking.refunds)}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {(cursors.length > 0 || next) && (
        <nav aria-label="Pages of the booking list" className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setCursors(cursors.slice(0, -1))}
            disabled={cursors.length === 0}
            className={buttonStyle}
          >
            Previous
          </button>
          <span role="status">Page {cursors.length + 1}</span>
          <button
            type="button"
            onClick={() => next && setCursors([...cursors, next])}
            disabled={!next}
            className={buttonStyle}
          >
            Next
          </button>
        </nav>
      )}
    </Card>
  );
};

export default BookingList;

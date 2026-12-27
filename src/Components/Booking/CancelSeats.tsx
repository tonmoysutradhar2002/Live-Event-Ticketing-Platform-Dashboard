import { useState, type FormEvent } from "react";
import Alert from "@/Components/Form/Alert";
import SubmitButton from "@/Components/Form/SubmitButton";
import { useCancelSeatsMutation, type Booking } from "@/redux/features/bookings/bookingsApi";
import { getErrorMessage } from "@/utils/errors";
import { formatMoney } from "@/utils/format";

type CancelSeatsProps = { booking: Booking; isUpdating: boolean; onOpen: () => void };

// Shows the refund first, and cancels only after a second click
const CancelSeats = ({ booking, isUpdating, onOpen }: CancelSeatsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [cancelSeats, { isLoading, error, reset }] = useCancelSeatsMutation();

  const activeSeats = booking.seats.filter((seat) => !seat.refund);
  const chosenSeats = activeSeats.filter((seat) => checkedIds.includes(seat.id));
  const refund = chosenSeats.reduce((sum, seat) => sum + (seat.refundIfCancelledNow ?? 0), 0);

  const open = () => {
    setIsOpen(true);
    onOpen(); // the refund gets smaller with time, so load the newest amounts
  };

  const close = () => {
    setIsOpen(false);
    setCheckedIds([]);
    reset();
  };

  const toggle = (seatId: string) =>
    setCheckedIds(checkedIds.includes(seatId) ? checkedIds.filter((id) => id !== seatId) : [...checkedIds, seatId]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await cancelSeats({ bookingId: booking.id, seatIds: chosenSeats.map((seat) => seat.id) });
    if (!result.error) {
      close();
    }
  };

  if (!isOpen) {
    return (
      <button type="button" onClick={open} className="w-full rounded-md border border-red-800 p-3 font-semibold text-red-800">
        Cancel seats
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-md border border-red-800 p-4">
      <fieldset disabled={isLoading}>
        <legend className="text-lg font-semibold">Which seats do you want to cancel?</legend>
        {activeSeats.map((seat) => (
          <label key={seat.id} className="flex items-center gap-3 py-2">
            <input
              type="checkbox"
              checked={checkedIds.includes(seat.id)}
              onChange={() => toggle(seat.id)}
              className="size-5"
            />
            <span className="font-semibold">{seat.name}</span>
            <span className="ml-auto tabular-nums">refund {formatMoney(seat.refundIfCancelledNow ?? 0, 2)}</span>
          </label>
        ))}
      </fieldset>
      <p role="status" className="flex justify-between gap-4 border-t border-gray-400 pt-2 font-bold">
        <span>You get back</span>
        <span className="tabular-nums">{formatMoney(refund, 2)}</span>
      </p>
      <p className="text-sm text-gray-700">
        The refund depends on the time until the event. The booking fee and VAT are not refunded. This cannot be undone.
      </p>
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <SubmitButton
        label={chosenSeats.length === 1 ? "Cancel 1 seat" : `Cancel ${chosenSeats.length} seats`}
        isLoading={isLoading || isUpdating}
        disabled={chosenSeats.length === 0}
      />
      <button type="button" onClick={close} disabled={isLoading} className="w-full p-2 font-semibold underline">
        Keep my seats
      </button>
    </form>
  );
};

export default CancelSeats;

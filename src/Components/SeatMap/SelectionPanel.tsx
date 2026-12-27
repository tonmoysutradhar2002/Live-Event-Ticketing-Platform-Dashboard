import type { FormEvent } from "react";
import { MdClose } from "react-icons/md";
import SubmitButton from "@/Components/Form/SubmitButton";
import TextField from "@/Components/Form/TextField";
import { formatMoney } from "@/utils/format";
import { getField } from "@/utils/forms";

export type SelectedSeat = { id: string; name: string; section: string; price: number };

type SelectionPanelProps = {
  seats: SelectedSeat[];
  maxSeats: number;
  isHolding: boolean;
  onRemove: (seatId: string) => void;
  onHold: (coupon: string) => void;
};

const SelectionPanel = ({ seats, maxSeats, isHolding, onRemove, onHold }: SelectionPanelProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onHold(getField(event.currentTarget, "coupon").trim().toUpperCase());
  };

  const total = seats.reduce((sum, seat) => sum + seat.price, 0);
  return (
    <section
      aria-label="Your selection"
      className="-mx-4 space-y-2 border-t border-gray-400 bg-white p-4 lg:mx-0 lg:rounded-md lg:border"
    >
      <h2 className="flex justify-between font-semibold">
        <span>
          {seats.length} of {maxSeats} seats
        </span>
        <span>{formatMoney(total)}</span>
      </h2>
      {seats.length === 0 ? (
        <p className="text-sm text-gray-700">Choose your seats on the map.</p>
      ) : (
        <>
          <ul className="flex flex-wrap gap-2">
            {seats.map((seat) => (
              <li key={seat.id}>
                <button
                  type="button"
                  onClick={() => onRemove(seat.id)}
                  disabled={isHolding}
                  aria-label={`Remove seat ${seat.name}, ${seat.section}, ${formatMoney(seat.price)}`}
                  className="flex items-center gap-1 rounded-md border border-brand px-2 py-1 text-sm font-semibold text-brand"
                >
                  {seat.name}
                  <MdClose aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-700">Before discounts, booking fee and VAT.</p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <details>
              <summary className="cursor-pointer py-1 text-sm font-semibold">I have a coupon code</summary>
              <TextField label="Coupon code" name="coupon" required={false} maxLength={50} autoComplete="off" />
            </details>
            <SubmitButton label="Hold seats" isLoading={isHolding} />
          </form>
        </>
      )}
    </section>
  );
};

export default SelectionPanel;

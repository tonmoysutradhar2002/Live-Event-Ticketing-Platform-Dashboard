import { MdClose } from "react-icons/md";
import { formatMoney } from "@/utils/format";

export type SelectedSeat = { id: string; name: string; section: string; price: number };

type SelectionPanelProps = { seats: SelectedSeat[]; maxSeats: number; onRemove: (seatId: string) => void };

const SelectionPanel = ({ seats, maxSeats, onRemove }: SelectionPanelProps) => {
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
        </>
      )}
    </section>
  );
};

export default SelectionPanel;

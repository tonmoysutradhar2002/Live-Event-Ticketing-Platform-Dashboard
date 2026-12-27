"use client";
import { useState, type KeyboardEvent } from "react";
import type { Seat, Section } from "@/redux/features/events/eventsApi";
import { formatMoney } from "@/utils/format";
import { getSeatLook } from "./seatLook";

type SeatMapProps = {
  sections: Section[];
  selectedIds: string[];
  onToggle?: (seat: Seat) => void; // without it the map is only for looking
};

const seatElementId = (seatId: string) => `seat-${seatId}`;

// Tab goes to the map once, the arrow keys move between the seats
const SeatMap = ({ sections, selectedIds, onToggle }: SeatMapProps) => {
  const rows = sections.flatMap((section) => section.rows);
  const [focusedId, setFocusedId] = useState(rows[0]?.seats[0]?.id);

  const handleKeyDown = (event: KeyboardEvent) => {
    const rowIndex = rows.findIndex((row) => row.seats.some((seat) => seat.id === focusedId));
    const row = rows[rowIndex];
    if (!row) {
      return;
    }
    const seatIndex = row.seats.findIndex((seat) => seat.id === focusedId);
    const seatInRow = (target?: { seats: Seat[] }) => target?.seats[Math.min(seatIndex, target.seats.length - 1)];

    const targets: Record<string, Seat | undefined> = {
      ArrowLeft: row.seats[seatIndex - 1],
      ArrowRight: row.seats[seatIndex + 1],
      ArrowUp: seatInRow(rows[rowIndex - 1]),
      ArrowDown: seatInRow(rows[rowIndex + 1]),
      Home: row.seats[0],
      End: row.seats[row.seats.length - 1],
    };
    if (event.key in targets) {
      event.preventDefault(); // the page must not scroll
      const target = targets[event.key];
      if (target) {
        document.getElementById(seatElementId(target.id))?.focus();
      }
    }
  };

  return (
    <div role="group" aria-label="Seat map. Use the arrow keys to move." onKeyDown={handleKeyDown} className="space-y-6">
      <p className="rounded-b-3xl bg-gray-800 py-2 text-center text-sm font-semibold tracking-widest text-white">STAGE</p>
      <p className="text-sm text-gray-700 md:hidden">Swipe long rows sideways to see all seats.</p>
      {sections.map((section) => (
        <section key={section.id} aria-label={section.name}>
          <h2 className="mb-2 flex justify-between font-semibold">
            <span>{section.name}</span>
            <span>{formatMoney(section.price)}</span>
          </h2>
          {/* On a phone long rows scroll sideways, because smaller seats would be hard to tap */}
          <div className="overflow-x-auto scroll-pl-8 p-1.5">
            <div className="mx-auto w-fit space-y-0.5 md:space-y-1">
              {section.rows.map((row) => (
                <div key={row.id} role="group" aria-label={`Row ${row.label}`} className="flex gap-0.5 md:gap-1">
                  <span aria-hidden className="sticky -left-1.5 z-10 flex w-5 items-center bg-white text-sm font-semibold">
                    {row.label}
                  </span>
                  {row.seats.map((seat) => {
                    const isSelected = selectedIds.includes(seat.id);
                    const { text, style, Icon } = getSeatLook(seat, isSelected);
                    const canToggle = onToggle !== undefined && seat.status === "AVAILABLE";
                    return (
                      <button
                        key={seat.id}
                        id={seatElementId(seat.id)}
                        type="button"
                        tabIndex={seat.id === focusedId ? 0 : -1}
                        aria-label={`Seat ${row.label}-${seat.number}, ${text}`}
                        aria-pressed={isSelected}
                        aria-disabled={!canToggle}
                        onFocus={() => setFocusedId(seat.id)}
                        onClick={() => canToggle && onToggle(seat)}
                        className={`flex size-7 shrink-0 scroll-mb-72 lg:scroll-mb-4 items-center justify-center rounded border text-xs font-semibold md:size-9 md:text-sm ${style} ${canToggle ? "" : "cursor-not-allowed"}`}
                      >
                        {Icon ? <Icon aria-hidden /> : seat.number}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default SeatMap;

"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Alert from "@/Components/Form/Alert";
import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import ConnectionStatus from "@/Components/SeatMap/ConnectionStatus";
import SeatLegend from "@/Components/SeatMap/SeatLegend";
import SeatMap from "@/Components/SeatMap/SeatMap";
import SelectionPanel from "@/Components/SeatMap/SelectionPanel";
import { useHoldSeats } from "@/hooks/useHoldSeats";
import { useLiveSeatMap } from "@/hooks/useLiveSeatMap";
import { useGetProfileQuery } from "@/redux/features/auth/authApi";
import type { Seat, SeatMapData } from "@/redux/features/events/eventsApi";
import { getHoldErrors, isNetworkError } from "@/utils/errors";
import { formatDateTime } from "@/utils/format";

const listSeats = (map: SeatMapData) =>
  map.sections.flatMap((section) =>
    section.rows.flatMap((row) =>
      row.seats.map((seat) => ({
        id: seat.id,
        name: `${row.label}-${seat.number}`,
        section: section.name,
        price: section.price,
        isAvailable: seat.status === "AVAILABLE",
      }))
    )
  );

export default function EventPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const { map, error, isFetching, refetch, connection } = useLiveSeatMap(eventId);
  const { data: user } = useGetProfileQuery();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const [holdSeats, hold] = useHoldSeats(eventId);
  const isHolding = hold.isLoading || hold.isSuccess;
  // The seats that are taken now can be our own: the next page is not open yet, or the answer got lost
  const mayBeOurs = isHolding || isNetworkError(hold.error);

  if (!map) {
    return error ? <LoadError error={error} isRetrying={isFetching} onRetry={refetch} /> : <Loading item={3} line={4} />;
  }

  const { event, sections } = map;
  const chosenSeats = listSeats(map).filter((seat) => selectedIds.includes(seat.id));
  const takenSeats = chosenSeats.filter((seat) => !seat.isAvailable);
  const selectedSeats = chosenSeats.filter((seat) => seat.isAvailable);

  // Somebody else was faster: say which seats are gone and keep the others
  if (takenSeats.length > 0 && !mayBeOurs) {
    setSelectedIds(selectedSeats.map((seat) => seat.id));
    setNotice(
      `No longer available: ${takenSeats.map((seat) => seat.name).join(", ")}.` +
        (selectedSeats.length > 0 ? " Your other seats are still selected." : "")
    );
  }

  const removeSeat = (seatId: string) => {
    hold.reset();
    setSelectedIds(selectedIds.filter((id) => id !== seatId));
    setNotice("");
  };

  const toggleSeat = (seat: Seat) => {
    hold.reset();
    if (selectedIds.includes(seat.id)) {
      removeSeat(seat.id);
    } else if (selectedIds.length >= event.maxSeats) {
      setNotice(`You can choose up to ${event.maxSeats} seats.`);
    } else {
      setSelectedIds([...selectedIds, seat.id]);
      setNotice("");
    }
  };

  const handleHold = async (coupon: string) => {
    setNotice("");
    const { data: booking } = await holdSeats(selectedIds, coupon);
    if (booking) {
      router.push(`/bookings/${booking.id}`);
    } else {
      refetch();
    }
  };

  const holdErrors = hold.error ? getHoldErrors(hold.error) : [];
  const isCustomer = user?.role === "customer";

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">{event.name}</h1>
        <p>{formatDateTime(event.startsAt)}</p>
        <p className="text-gray-700">{event.venue}</p>
      </div>
      <ConnectionStatus connection={connection} />
      <SeatLegend />
      <div className="gap-8 lg:grid lg:grid-cols-[1fr_18rem] lg:items-start">
        <SeatMap sections={sections} selectedIds={selectedIds} onToggle={isCustomer && !isHolding ? toggleSeat : undefined} />
        {isCustomer && (
          <div className="sticky bottom-0 z-20 mt-6 lg:bottom-auto lg:top-4 lg:mt-0">
            {holdErrors.length > 0 && (
              <Alert>
                {holdErrors.map((message) => (
                  <p key={message}>{message}</p>
                ))}
              </Alert>
            )}
            {notice && <Alert>{notice}</Alert>}
            <SelectionPanel
              seats={mayBeOurs ? chosenSeats : selectedSeats}
              maxSeats={event.maxSeats}
              isHolding={isHolding}
              onRemove={removeSeat}
              onHold={handleHold}
            />
          </div>
        )}
      </div>
    </div>
  );
}

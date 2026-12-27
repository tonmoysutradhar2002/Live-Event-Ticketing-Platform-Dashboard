import { useRef } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { useCreateHoldMutation } from "@/redux/features/bookings/bookingsApi";

// Trying again with the same seats sends the same key. So when the first answer got lost on the way,
// the server returns that hold and does not make a second one.
export const useHoldSeats = (eventId: string) => {
  const [createHold, result] = useCreateHoldMutation();
  const lastTry = useRef({ content: "", idempotencyKey: "" });

  const holdSeats = (seatIds: string[], coupon: string) => {
    const content = JSON.stringify([seatIds, coupon]);
    if (lastTry.current.content !== content) {
      lastTry.current = { content, idempotencyKey: nanoid() };
    }
    return createHold({ eventId, seatIds, coupon, idempotencyKey: lastTry.current.idempotencyKey });
  };

  return [holdSeats, result] as const;
};

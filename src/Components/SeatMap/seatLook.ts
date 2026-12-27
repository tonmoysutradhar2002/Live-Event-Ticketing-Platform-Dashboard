import type { IconType } from "react-icons";
import { MdCheck, MdClose, MdLock, MdStar } from "react-icons/md";
import type { Seat } from "@/redux/features/events/eventsApi";

type SeatLook = { text: string; style: string; Icon?: IconType };

// Every state has its own icon, so nobody has to tell the colours apart
export const seatLooks = {
  available: { text: "available", style: "border-green-800 bg-white text-green-900 hover:bg-green-100" },
  selected: { text: "selected", style: "border-brand bg-brand text-white", Icon: MdCheck },
  held: { text: "held by someone else", style: "border-amber-800 bg-amber-100 text-amber-900", Icon: MdLock },
  sold: { text: "sold", style: "border-gray-500 bg-gray-200 text-gray-700", Icon: MdClose },
  mine: { text: "yours", style: "border-blue-800 bg-blue-100 text-blue-900", Icon: MdStar },
} satisfies Record<string, SeatLook>;

export const getSeatLook = (seat: Seat, isSelected: boolean): SeatLook => {
  if (seat.status === "AVAILABLE") {
    return isSelected ? seatLooks.selected : seatLooks.available;
  }
  if (seat.mine) {
    return seatLooks.mine;
  }
  return seat.status === "HELD" ? seatLooks.held : seatLooks.sold;
};

import { apiSlice } from "../../api/apiSlice";
import { getAttributes, type ApiResponse } from "../../api/types";

export type EventSummary = { id: string; name: string; startsAt: string; venue: string };

export type SeatStatus = "AVAILABLE" | "HELD" | "SOLD";
export type Seat = { id: string; number: number; status: SeatStatus; mine: boolean };
export type Row = { id: string; label: string; seats: Seat[] };
export type Section = { id: string; name: string; price: number; rows: Row[] };

export type SeatMapData = {
  event: EventSummary & { maxSeats: number; holdMinutes: number };
  version: number;
  serverTime: string;
  sections: Section[];
};

// The WebSocket message for changed seats
export type SeatsMessage = {
  eventId: string;
  version: number;
  seats: { id: string; status: SeatStatus }[];
};

export const eventsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<EventSummary[], void>({
      query: () => "/events",
      transformResponse: (response: ApiResponse<{ events: EventSummary[] }>) => getAttributes(response).events,
    }),
    getSeatMap: builder.query<SeatMapData, string>({
      query: (eventId) => `/events/${encodeURIComponent(eventId)}/seats`,
      transformResponse: getAttributes<SeatMapData>,
    }),
  }),
});

export const { useGetEventsQuery, useGetSeatMapQuery } = eventsApi;

// Changes the loaded map, but only when the message is exactly the next version
export const applySeatsMessage = ({ eventId, version, seats }: SeatsMessage) =>
  eventsApi.util.updateQueryData("getSeatMap", eventId, (map) => {
    if (version !== map.version + 1) {
      return;
    }
    map.version = version;
    const newStatus = new Map(seats.map((seat) => [seat.id, seat.status]));
    for (const seat of map.sections.flatMap((section) => section.rows.flatMap((row) => row.seats))) {
      const status = newStatus.get(seat.id);
      if (status) {
        seat.status = status;
        seat.mine = seat.mine && status === "SOLD"; // my held seat is sold: I paid for it
      }
    }
  });

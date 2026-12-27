import { apiSlice } from "../../api/apiSlice";
import { getAttributes, type ApiResponse } from "../../api/types";

export type BookingStatus = "HELD" | "PAID" | "EXPIRED" | "CANCELLED";
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "MISMATCH" | "REFUND_DUE";

// All money is in poisha
export type Price = {
  gross: number;
  earlyBird: number;
  subtotal: number;
  discount: number;
  serviceFee: number;
  vat: number;
  payable: number;
};

export type BookingSeat = {
  id: string;
  name: string;
  price: number;
  netPrice: number;
  ticketCode: string | null;
  refund: { percentBps: number; amount: number } | null;
  refundIfCancelledNow: number | null;
};

export type Booking = {
  id: string;
  event: { id: string; name: string; startsAt: string };
  status: BookingStatus;
  heldAt: string;
  expiresAt: string;
  paidAt: string | null;
  coupon: string | null;
  price: Price;
  seats: BookingSeat[];
  payments: { paymentRef: string; status: PaymentStatus; reason: string | null }[]; // the newest first
};

type HoldRequest = { eventId: string; seatIds: string[]; coupon: string; idempotencyKey: string };
type Payment = { paymentRef: string; amount: number; payUrl: string };

const bookingsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createHold: builder.mutation<Booking, HoldRequest>({
      query: ({ idempotencyKey, ...body }) => ({
        url: "/holds",
        method: "POST",
        body,
        headers: { "Idempotency-Key": idempotencyKey },
      }),
      transformResponse: (response: ApiResponse<{ booking: Booking }>) => getAttributes(response).booking,
    }),
    getBooking: builder.query<{ booking: Booking; serverTime: string }, string>({
      query: (bookingId) => `/bookings/${encodeURIComponent(bookingId)}`,
      transformResponse: getAttributes<{ booking: Booking; serverTime: string }>,
      providesTags: ["Booking"],
    }),
    getBookings: builder.query<Booking[], void>({
      query: () => "/bookings",
      transformResponse: (response: ApiResponse<{ bookings: Booking[] }>) => getAttributes(response).bookings,
      providesTags: ["Booking"],
    }),
    cancelSeats: builder.mutation<unknown, { bookingId: string; seatIds: string[] }>({
      query: ({ bookingId, seatIds }) => ({
        url: `/bookings/${encodeURIComponent(bookingId)}/cancel`,
        method: "POST",
        body: { seatIds },
      }),
      // Also after an error, because the seats may be cancelled already in another tab
      invalidatesTags: ["Booking"],
    }),
    startPayment: builder.mutation<Payment, string>({
      query: (bookingId) => ({ url: `/bookings/${encodeURIComponent(bookingId)}/payments`, method: "POST" }),
      transformResponse: (response: ApiResponse<{ payment: Payment }>) => getAttributes(response).payment,
    }),
  }),
});

export const {
  useCreateHoldMutation,
  useGetBookingQuery,
  useGetBookingsQuery,
  useStartPaymentMutation,
  useCancelSeatsMutation,
} = bookingsApi;

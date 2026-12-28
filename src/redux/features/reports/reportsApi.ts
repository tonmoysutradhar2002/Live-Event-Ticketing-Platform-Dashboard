import { apiSlice } from "../../api/apiSlice";
import { getAttributes, type ApiResponse } from "../../api/types";

// Days like "2026-12-30", in Dhaka time and both included
export type DateRange = { from: string; to: string };
type ReportRequest = { eventId: string; range: DateRange };

export type DaySales = { date: string; bookings: number; revenue: number; refunds: number };
export type DailySales = { days: DaySales[]; total: Omit<DaySales, "date"> };

export type SectionSales = {
  id: string;
  name: string;
  seatsSold: number;
  capacity: number;
  occupancyPercent: number;
};

export type Sale = {
  id: string;
  status: "PAID" | "CANCELLED";
  paidAt: string;
  coupon: string | null;
  payable: number;
  refunds: number;
  email: string;
  customer: string | null;
  seats: string[];
};
type SalesPage = { bookings: Sale[]; next: string | null };
type SalesRequest = ReportRequest & { email: string; status: string; after: string };

export type PaymentProblem = {
  paymentRef: string;
  status: "MISMATCH" | "REFUND_DUE";
  reason: string | null;
  amount: number;
  updatedAt: string;
  bookingId: string;
  email: string;
};

const reportUrl = (eventId: string, report: string) => `/reports/${encodeURIComponent(eventId)}/${report}`;

const reportsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDailySales: builder.query<DailySales, ReportRequest>({
      query: ({ eventId, range }) => ({ url: reportUrl(eventId, "daily"), params: range }),
      transformResponse: getAttributes<DailySales>,
    }),
    getSectionSales: builder.query<SectionSales[], ReportRequest>({
      query: ({ eventId, range }) => ({ url: reportUrl(eventId, "sections"), params: range }),
      transformResponse: (response: ApiResponse<{ sections: SectionSales[] }>) => getAttributes(response).sections,
    }),
    getSales: builder.query<SalesPage, SalesRequest>({
      query: ({ eventId, range, email, status, after }) => ({
        url: reportUrl(eventId, "bookings"),
        params: { ...range, email, status, ...(after && { after }) },
      }),
      transformResponse: getAttributes<SalesPage>,
    }),
    getPaymentProblems: builder.query<PaymentProblem[], string>({
      query: (eventId) => reportUrl(eventId, "payment-problems"),
      transformResponse: (response: ApiResponse<{ payments: PaymentProblem[] }>) => getAttributes(response).payments,
    }),
  }),
});

export const { useGetDailySalesQuery, useGetSectionSalesQuery, useGetSalesQuery, useGetPaymentProblemsQuery } =
  reportsApi;

import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useGetPaymentProblemsQuery } from "@/redux/features/reports/reportsApi";
import { formatMoney, formatShortDateTime } from "@/utils/format";
import Card from "./Card";

const texts = { MISMATCH: "Wrong amount", REFUND_DUE: "Must be refunded" };

const PaymentProblems = ({ eventId }: { eventId: string }) => {
  const { data, error, isFetching, refetch } = useGetPaymentProblemsQuery(eventId, {
    refetchOnMountOrArgChange: true,
  });

  return (
    <Card title="Payment problems">
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {!data && !error && <Loading line={2} />}
      {data?.length === 0 && <p>No problems. Every payment that came in belongs to a booking.</p>}
      <ul className="divide-y divide-gray-300">
        {data?.map((payment) => (
          <li key={payment.paymentRef} className="py-3">
            <p className="font-semibold text-red-800">{texts[payment.status]}</p>
            <p>{payment.reason}</p>
            <p className="break-words text-sm text-gray-700">
              {payment.email}, price {formatMoney(payment.amount)}, {formatShortDateTime(payment.updatedAt)}
            </p>
            <p className="break-all text-sm text-gray-700">{payment.paymentRef}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default PaymentProblems;

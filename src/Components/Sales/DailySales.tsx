import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useGetDailySalesQuery, type DateRange } from "@/redux/features/reports/reportsApi";
import { formatMoney } from "@/utils/format";
import Card from "./Card";
import RevenueChart from "./RevenueChart";

const DailySales = ({ eventId, range }: { eventId: string; range: DateRange }) => {
  const { currentData, error, isFetching, refetch } = useGetDailySalesQuery(
    { eventId, range },
    { refetchOnMountOrArgChange: true }
  );

  if (error) {
    return <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />;
  }
  if (!currentData) {
    return <Loading item={2} line={3} />;
  }

  const { days, total } = currentData;
  const tiles = [
    { label: "Revenue", value: formatMoney(total.revenue) },
    { label: "Bookings", value: total.bookings.toLocaleString("en-US") },
    { label: "Refunds", value: formatMoney(total.refunds) },
  ];

  return (
    <>
      <dl className="grid gap-4 sm:grid-cols-3">
        {tiles.map(({ label, value }) => (
          <div key={label} className="rounded-md border border-gray-400 p-4">
            <dt className="text-gray-700">{label}</dt>
            <dd className="text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <Card title="Revenue per day">
        <RevenueChart days={days} />
      </Card>
    </>
  );
};

export default DailySales;

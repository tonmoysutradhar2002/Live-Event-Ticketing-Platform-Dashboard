import LoadError from "@/Components/others/LoadError";
import Loading from "@/Components/others/Loading";
import { useGetSectionSalesQuery, type DateRange } from "@/redux/features/reports/reportsApi";
import Card from "./Card";

const SectionSales = ({ eventId, range }: { eventId: string; range: DateRange }) => {
  const { currentData, error, isFetching, refetch } = useGetSectionSalesQuery(
    { eventId, range },
    { refetchOnMountOrArgChange: true }
  );

  return (
    <Card title="Seats sold per section">
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={refetch} />}
      {!currentData && !error && <Loading line={3} />}
      <ul className="space-y-4">
        {currentData?.map((section) => (
          <li key={section.id}>
            <p className="flex justify-between gap-4">
              <span className="font-semibold">{section.name}</span>
              <span className="tabular-nums">
                {section.seatsSold.toLocaleString("en-US")} of {section.capacity.toLocaleString("en-US")} (
                {section.occupancyPercent.toFixed(2)}%)
              </span>
            </p>
            <div aria-hidden className="mt-1 h-2 overflow-hidden rounded bg-gray-200">
              <div className="h-full rounded bg-brand" style={{ width: `${section.occupancyPercent}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="text-sm text-gray-700">Sold in the chosen days, without cancelled seats.</p>
    </Card>
  );
};

export default SectionSales;

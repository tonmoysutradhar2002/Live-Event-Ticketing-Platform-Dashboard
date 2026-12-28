import { useState } from "react";
import type { DaySales } from "@/redux/features/reports/reportsApi";
import { formatDay, formatMoney } from "@/utils/format";

const describe = (day: DaySales) =>
  `${formatDay(day.date)}: ${formatMoney(day.revenue)}, ${day.bookings} ${day.bookings === 1 ? "booking" : "bookings"}`;

// One bar per day. The table below has the same numbers for keyboards and screen readers.
const RevenueChart = ({ days }: { days: DaySales[] }) => {
  const [activeDate, setActiveDate] = useState<string | null>(null);
  const highest = Math.max(...days.map((day) => day.revenue));
  const activeDay = days.find((day) => day.date === activeDate);
  const bestDay = days.find((day) => day.revenue === highest);
  const first = days[0];
  const last = days[days.length - 1];

  if (!first || !last || !bestDay || highest === 0) {
    return <p>There were no sales in these days.</p>;
  }

  return (
    <div>
      <div aria-hidden onPointerLeave={() => setActiveDate(null)}>
        <p className="mb-2 min-h-10 text-sm text-gray-700">
          {activeDay ? describe(activeDay) : `Best day: ${describe(bestDay)}`}
        </p>
        <div className="flex h-40 items-stretch border-b border-gray-500">
          {days.map((day) => (
            <div
              key={day.date}
              onPointerEnter={() => setActiveDate(day.date)}
              onPointerDown={() => setActiveDate(day.date)}
              className={`flex min-w-0 flex-1 items-end justify-center ${day.date === activeDate ? "bg-gray-200" : ""} ${days.length <= 60 ? "px-px" : ""}`}
            >
              <div
                className="w-full max-w-6 rounded-t bg-brand"
                style={{ height: `${(day.revenue / highest) * 100}%`, minHeight: day.revenue > 0 ? 2 : 0 }}
              />
            </div>
          ))}
        </div>
        <p className="mt-1 flex justify-between text-sm text-gray-700">
          <span>{formatDay(first.date)}</span>
          {days.length > 1 && <span>{formatDay(last.date)}</span>}
        </p>
      </div>
      <details className="mt-3">
        <summary className="cursor-pointer py-1 font-semibold">Show every day in a table</summary>
        <div className="max-h-96 overflow-auto" tabIndex={0} role="region" aria-label="Sales of every day">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-gray-400 text-right">
                <th className="py-2 pr-3 text-left">Day</th>
                <th className="py-2 pr-3">Bookings</th>
                <th className="py-2 pr-3">Revenue</th>
                <th className="py-2">Refunds</th>
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day.date} className="whitespace-nowrap border-b border-gray-300 text-right tabular-nums">
                  <th scope="row" className="py-2 pr-3 text-left font-normal">
                    {formatDay(day.date)}
                  </th>
                  <td className="py-2 pr-3">{day.bookings}</td>
                  <td className="py-2 pr-3">{formatMoney(day.revenue)}</td>
                  <td className="py-2">{formatMoney(day.refunds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
};

export default RevenueChart;

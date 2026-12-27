import type { Price } from "@/redux/features/bookings/bookingsApi";
import { formatMoney } from "@/utils/format";

type PriceBreakdownProps = { price: Price; coupon: string | null };

const PriceBreakdown = ({ price, coupon }: PriceBreakdownProps) => {
  const { gross, earlyBird, subtotal, discount, serviceFee, vat, payable } = price;
  const rounding = payable - (subtotal - discount + serviceFee + vat);
  const lines = [
    { label: "Seats", amount: gross },
    { label: "Early bird discount", amount: -earlyBird, hideZero: true },
    { label: "Discount (group or coupon, the larger one)", amount: -discount, hideZero: true },
    { label: "Booking fee", amount: serviceFee },
    { label: "VAT", amount: vat },
    { label: "Rounding to whole BDT", amount: rounding, hideZero: true },
  ];

  return (
    <section aria-labelledby="price-title" className="rounded-md border border-gray-400 p-4">
      <h2 id="price-title" className="mb-2 text-lg font-semibold">
        Price
      </h2>
      <dl className="space-y-1">
        {lines
          .filter((line) => !line.hideZero || line.amount !== 0)
          .map((line) => (
            <div key={line.label} className="flex justify-between gap-4">
              <dt>{line.label}</dt>
              <dd className="shrink-0 tabular-nums">{formatMoney(line.amount, 2)}</dd>
            </div>
          ))}
        <div className="flex justify-between gap-4 border-t border-gray-400 pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd className="shrink-0 tabular-nums">{formatMoney(payable, 2)}</dd>
        </div>
      </dl>
      {coupon && discount === 0 && (
        <p className="mt-2 text-sm text-gray-700">The coupon {coupon} gives no discount on this booking.</p>
      )}
    </section>
  );
};

export default PriceBreakdown;

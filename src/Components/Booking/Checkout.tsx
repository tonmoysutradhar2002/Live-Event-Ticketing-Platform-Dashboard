import Alert from "@/Components/Form/Alert";
import { useStartPaymentMutation, type Booking } from "@/redux/features/bookings/bookingsApi";
import { getErrorMessage } from "@/utils/errors";
import { formatMoney } from "@/utils/format";
import Countdown from "./Countdown";

type CheckoutProps = { booking: Booking; secondsLeft: number };

const Checkout = ({ booking, secondsLeft }: CheckoutProps) => {
  const [startPayment, { isLoading, isSuccess, error }] = useStartPaymentMutation();

  const handlePay = async () => {
    const { data } = await startPayment(booking.id);
    if (data) {
      window.location.assign(data.payUrl); // the page of the payment gateway
    }
  };

  return (
    <div className="space-y-4">
      <Countdown secondsLeft={secondsLeft} />
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <button
        type="button"
        onClick={handlePay}
        disabled={isLoading || isSuccess}
        className="w-full rounded-md bg-brand p-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60"
      >
        {isLoading || isSuccess ? "Please wait..." : `Pay ${formatMoney(booking.price.payable)}`}
      </button>
    </div>
  );
};

export default Checkout;

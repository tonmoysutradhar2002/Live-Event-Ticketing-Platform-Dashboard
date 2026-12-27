import { MdTimer } from "react-icons/md";

const Countdown = ({ secondsLeft }: { secondsLeft: number }) => {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const isUrgent = secondsLeft <= 60;
  return (
    <div
      className={`rounded-md border p-3 ${isUrgent ? "border-red-700 bg-red-50 text-red-900" : "border-gray-400 bg-gray-50"}`}
    >
      <p className="flex items-center gap-2">
        <MdTimer aria-hidden className="shrink-0 text-2xl" />
        <span>
          We keep these seats for you for{" "}
          <strong role="timer" className="tabular-nums">
            {minutes}:{seconds}
          </strong>
        </span>
      </p>
      {/* Read aloud once, not every second */}
      <p role="status" className="font-semibold">
        {isUrgent && "Less than a minute left."}
      </p>
    </div>
  );
};

export default Countdown;

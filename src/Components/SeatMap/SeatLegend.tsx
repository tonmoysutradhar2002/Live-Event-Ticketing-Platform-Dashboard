import { seatLooks } from "./seatLook";

const SeatLegend = () => (
  <ul aria-label="What the seats look like" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
    {Object.values(seatLooks).map((look) => (
      <li key={look.text} className="flex items-center gap-1.5">
        <span
          aria-hidden
          className={`flex size-6 items-center justify-center rounded border text-xs font-semibold ${look.style}`}
        >
          {"Icon" in look ? <look.Icon /> : 1}
        </span>
        {look.text}
      </li>
    ))}
  </ul>
);

export default SeatLegend;

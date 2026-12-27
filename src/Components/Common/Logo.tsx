import Link from "next/link";
import { MdEventSeat } from "react-icons/md";

const Logo = () => (
  <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold">
    <MdEventSeat aria-hidden className="text-2xl" />
    Live Event Tickets
  </Link>
);

export default Logo;

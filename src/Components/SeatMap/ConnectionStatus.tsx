import { MdSync, MdSyncProblem, MdWifi } from "react-icons/md";
import type { Connection } from "@/hooks/useLiveSeatMap";

const looks = {
  connecting: { text: "Connecting...", style: "text-gray-700", Icon: MdSync },
  live: { text: "Live: seats update by themselves", style: "text-green-800", Icon: MdWifi },
  reconnecting: {
    text: "Connection lost. Reconnecting... The seats may be out of date.",
    style: "text-red-800",
    Icon: MdSyncProblem,
  },
};

const ConnectionStatus = ({ connection }: { connection: Connection }) => {
  const { text, style, Icon } = looks[connection];
  return (
    <p role="status" className={`flex items-center gap-1.5 text-sm font-semibold ${style}`}>
      <Icon aria-hidden className="shrink-0 text-lg" />
      {text}
    </p>
  );
};

export default ConnectionStatus;

import { useEffect, useState } from "react";

// Counts down with the time of the server. The browser only measures how long ago the answer came,
// so a wrong clock on the computer does not matter.
export const useSecondsLeft = (expiresAt: string, serverTime: string, receivedAt: number) => {
  const [now, setNow] = useState(receivedAt);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);

  const passed = Math.max(0, now - receivedAt);
  const left = new Date(expiresAt).getTime() - new Date(serverTime).getTime() - passed;
  return Math.max(0, Math.ceil(left / 1000));
};

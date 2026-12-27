import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { io } from "socket.io-client";
import { API_URL } from "@/redux/api/baseUrl";
import { applySeatsMessage, useGetSeatMapQuery, type SeatsMessage } from "@/redux/features/events/eventsApi";
import type { AppDispatch } from "@/redux/store/store";
import { getAccessToken } from "@/utils/session";

const RETRY_MS = 3000;

export type Connection = "connecting" | "live" | "reconnecting";

// The seat map of an event, kept up to date over the WebSocket.
// Every change raises the version of the event. When the map has an older version than the newest one
// we heard of, we missed something and load the whole map again.
export const useLiveSeatMap = (eventId: string) => {
  const dispatch = useDispatch<AppDispatch>();
  const [connection, setConnection] = useState<Connection>("connecting");
  const [newestVersion, setNewestVersion] = useState(0);
  const { data, error, isError, isFetching, refetch } = useGetSeatMapQuery(eventId, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    const socket = io(API_URL, {
      transports: ["websocket"],
      reconnectionDelayMax: RETRY_MS,
      auth: (sendAuth) => sendAuth({ token: getAccessToken() }),
    });
    let retryTimer: ReturnType<typeof setTimeout>;
    const sawVersion = (version: number) => setNewestVersion((newest) => Math.max(newest, version));

    // After the first connect and after every lost connection
    socket.on("connect", () => {
      socket.emit("watch-event", eventId, ({ version }: { version?: number }) => {
        if (version !== undefined) {
          sawVersion(version);
          setConnection("live");
        }
      });
    });

    socket.on("seats", (message: SeatsMessage) => {
      if (message.eventId === eventId) {
        dispatch(applySeatsMessage(message));
        sawVersion(message.version);
      }
    });

    // Socket.IO tries again by itself, except when the server refused us
    const handleLostConnection = () => {
      setConnection("reconnecting");
      if (!socket.active) {
        refetch(); // gets a new access token if the old one has expired
        retryTimer = setTimeout(() => socket.connect(), RETRY_MS);
      }
    };
    socket.on("disconnect", handleLostConnection);
    socket.on("connect_error", handleLostConnection);

    // Without this it can take most of a minute to notice that the network is gone
    const handleOffline = () => socket.io.engine.close();
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      clearTimeout(retryTimer);
      setNewestVersion(0); // another event has its own numbers
      socket.off();
      socket.disconnect();
    };
  }, [eventId, dispatch, refetch]);

  const isBehind = data !== undefined && data.version < newestVersion;
  useEffect(() => {
    if (!isBehind || isFetching) {
      return;
    }
    const timer = setTimeout(refetch, isError ? RETRY_MS : 0);
    return () => clearTimeout(timer);
  }, [isBehind, isFetching, isError, refetch]);

  return { map: data, error, isFetching, refetch, connection };
};

"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

/** "Open now" or "Closed now", worked out in the visitor's browser and refreshed each minute. */
export function OpenStatus() {
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);
  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className={`open-status${status ? (status.open ? " is-open" : " is-closed") : ""}`}>
      {status ? status.text : "Mon to Sat, 8 am to 5 pm"}
    </span>
  );
}

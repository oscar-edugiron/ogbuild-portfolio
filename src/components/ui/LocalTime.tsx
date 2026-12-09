"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/** Current time in Honduras; rendered only on the client to avoid hydration drift. */
export function LocalTime({ className = "" }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => null,
  );

  return (
    <time className={`tabular-nums ${className}`} suppressHydrationWarning>
      {time ?? "--:--"} <span className="text-faint">GMT−6</span>
    </time>
  );
}

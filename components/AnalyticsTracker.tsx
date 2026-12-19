"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const STORAGE_KEY = "hv_vid";

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const windowDnt = (window as Window & { doNotTrack?: string }).doNotTrack;
    const doNotTrack =
      navigator.doNotTrack === "1" ||
      windowDnt === "1" ||
      navigator.doNotTrack === "yes";
    if (doNotTrack) return;

    let visitorId = localStorage.getItem(STORAGE_KEY);
    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem(STORAGE_KEY, visitorId);
    }

    fetch("/api/analytics/collect", {
      method: "POST",
      headers: { "content-type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        path: pathname,
        referrer: document.referrer || null,
        visitorId,
      }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}

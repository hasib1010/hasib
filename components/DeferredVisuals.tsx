"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });

// Three.js and the custom cursor stay out of the first load. They mount after
// the browser is idle, and only when the device can actually use them.
export default function DeferredVisuals() {
  const [cursor, setCursor] = useState(false);
  const [hero, setHero] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = () => {
      if (window.matchMedia("(pointer: fine)").matches) setCursor(true);
      if (window.matchMedia("(min-width: 901px)").matches) setHero(true);
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1800 });
      return () => window.cancelIdleCallback(id);
    }

    const id = globalThis.setTimeout(start, 700);
    return () => globalThis.clearTimeout(id);
  }, []);

  return (
    <>
      {cursor ? <CustomCursor /> : null}
      {hero ? <Hero3D /> : null}
    </>
  );
}

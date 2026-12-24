"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo, useState, useRef, useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import BrowserFrame from "@/components/BrowserFrame";
import StageCover from "@/components/StageCover";
import { resolveWorkGroup, WORK_GROUPS } from "@/data/showcase";

export interface WorkItem {
  id: string;
  client: string;
  category: string;
  outcome?: string;
  image: string;
  group: string;
  stage: string;
  frame?: "browser" | "phone";
  fullPage?: string;
}

function MagneticCard({ children, href }: { children: React.ReactNode; href: string }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      card.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = "translate(0, 0)";
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <Link 
      ref={cardRef} 
      href={href} 
      className="tile"
      style={{ transition: "transform 0.2s ease-out" }}
    >
      {children}
    </Link>
  );
}

function subscribeToUrl() {
  return () => {};
}

function readGroupParam() {
  return new URLSearchParams(window.location.search).get("group") ?? "";
}

function knownGroup(name?: string) {
  if (name && (name === "All" || (WORK_GROUPS as readonly string[]).includes(name))) return name;
  return undefined;
}

export default function WorkIndex({
  items,
  initial,
  limit,
  viewAllBase,
}: {
  items: WorkItem[];
  initial?: string;
  limit?: number;
  viewAllBase?: string;
}) {
  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.group, (counts.get(item.group) ?? 0) + 1));
    const known = WORK_GROUPS.filter((name) => counts.has(name)).map(
      (name) => [name, counts.get(name) ?? 0] as const,
    );
    const extra = [...counts.entries()].filter(
      ([name]) => !(WORK_GROUPS as readonly string[]).includes(name),
    );
    return [["All", items.length] as const, ...known, ...extra];
  }, [items]);
  // Cached /case-studies HTML can ignore ?group=, so read the query on the client.
  // Old links still use ?group=WordPress, which resolveWorkGroup maps to CMS.
  const urlGroup = useSyncExternalStore(subscribeToUrl, readGroupParam, () => "");
  const resolved = knownGroup(resolveWorkGroup(urlGroup || initial));
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked ?? resolved ?? "All";
  const matched = active === "All" ? items : items.filter((item) => item.group === active);
  const shown = typeof limit === "number" ? matched.slice(0, limit) : matched;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {groups.map(([name, count]) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => setPicked(name)}
          >
            {name}
            <span>{count}</span>
          </button>
        ))}
      </div>

      <ul className="tiles">
        {shown.map((item, index) => (
          <motion.li key={item.id}>
            <MagneticCard href={`/case-studies/${item.id}`}>
              <div
                className={`stage stage--sm stage--cover${item.frame === "phone" ? " stage--phone" : ""}${item.fullPage ? " stage--scroll" : ""}`}
                style={{ "--stage": item.stage } as React.CSSProperties}
              >
                {item.frame === "phone" ? (
                  <div className="phone">
                    <Image
                      src={item.image}
                      alt={`${item.client}, ${item.category}`}
                      width={390}
                      height={844}
                      sizes="168px"
                      priority={index < 3}
                      unoptimized
                    />
                  </div>
                ) : (
                  <BrowserFrame
                    src={item.image}
                    alt={`${item.client}, ${item.category}`}
                    fullPage={item.fullPage}
                    priority={index < 3}
                    sizes="(max-width: 600px) 92vw, (max-width: 960px) 46vw, 400px"
                  />
                )}
                <StageCover
                  title={item.client}
                  category={item.category}
                  image={item.image}
                  frame={item.frame}
                />
              </div>
              <span className="tile__kind">{item.outcome ?? item.category}</span>
              <strong>{item.client}</strong>
            </MagneticCard>
          </motion.li>
        ))}
      </ul>

      {viewAllBase ? (
        <p className="work-all">
          <Link
            className="btn btn--primary"
            href={
              active === "All"
                ? viewAllBase
                : `${viewAllBase}?group=${encodeURIComponent(active)}`
            }
          >
            View all projects
            <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      ) : null}
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import BrowserFrame from "@/components/BrowserFrame";

export interface WorkItem {
  id: string;
  client: string;
  category: string;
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

export default function WorkIndex({ items }: { items: WorkItem[] }) {
  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.group, (counts.get(item.group) ?? 0) + 1));
    return [["All", items.length] as const, ...counts.entries()];
  }, [items]);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((item) => item.group === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {groups.map(([name, count]) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => setActive(name)}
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
                className={`stage stage--sm${item.frame === "phone" ? " stage--phone" : ""}`}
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
              </div>
              <span className="tile__kind">{item.category}</span>
              <strong>{item.client}</strong>
            </MagneticCard>
          </motion.li>
        ))}
      </ul>
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Java",
  "Flutter", "React Native", "PostgreSQL", "MongoDB", "Docker",
  "AWS", "GraphQL", "FastAPI", "Spring Boot", "WordPress", "Squarespace", "Webflow"
];

export default function TechMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const marquee = marqueeRef.current;
    const items = marquee.querySelectorAll(".marquee-item");
    
    gsap.set(items, { x: 0 });
    
    gsap.to(items, {
      x: "-100%",
      duration: 30,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % window.innerWidth)
      }
    });
  }, []);

  return (
    <div className="tech-marquee" style={{ overflow: "hidden", padding: "2rem 0" }}>
      <div ref={marqueeRef} className="marquee-track" style={{ display: "flex", gap: "2rem", whiteSpace: "nowrap" }}>
        {[...technologies, ...technologies, ...technologies].map((tech, i) => (
          <span
            key={i}
            className="marquee-item"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "100px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

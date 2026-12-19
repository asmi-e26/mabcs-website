"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  /** "fade" animates the element itself, "stagger" animates its direct children */
  variant: "fade" | "stagger";
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** Adds the `.in` class once the element scrolls into view (same behaviour as the prototype). */
export default function Reveal({ variant, as: Tag = "div", className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cn(className, variant, seen && "in")}>
      {children}
    </Tag>
  );
}

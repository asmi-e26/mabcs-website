"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  items: { q: string; a: string }[];
  /** Index of the question that starts open. Leave out to start with all closed. */
  defaultOpen?: number;
};

export default function FaqAccordion({ items, defaultOpen }: Props) {
  const [open, setOpen] = useState<number | null>(defaultOpen ?? null);
  const uid = useId();

  return (
    <div className="fq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qId = `${uid}-q${i}`;
        const aId = `${uid}-a${i}`;
        return (
          <div className={cn("fq-item", isOpen && "open")} key={item.q}>
            <h3>
              <button
                type="button"
                className="fq-q"
                id={qId}
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <Plus />
              </button>
            </h3>
            <div className="fq-a" id={aId} role="region" aria-labelledby={qId}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
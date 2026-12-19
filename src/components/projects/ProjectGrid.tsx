"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/cn";

export default function ProjectGrid() {
  const [active, setActive] = useState<string>("all");
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);
  const label = (id: string) => projectCategories.find((c) => c.id === id)?.label ?? "";

  return (
    <>
      <div className="filters" role="tablist" aria-label="Project categories">
        {projectCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active === c.id}
            className={cn("filter", active === c.id && "on")}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {list.map((p) => (
          <figure className="project" key={p.id}>
            <img src={p.image} alt={p.alt} loading="lazy" />
            <figcaption>
              <span>{label(p.category)}</span>
              <strong>{p.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
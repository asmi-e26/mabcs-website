/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { images } from "@/data/images";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/cn";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header id="top" className={cn(solid && "solid")}>
      <div className="wrap nav">
        <a href="#" className="brand" aria-label="MABCS home">
          <img src={images.logo} alt="MABCS logo" />
        </a>
        <nav className="links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.id} href={l.href} className={cn(active === l.id && "on")}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="btn btn-primary">
          Get a quote
        </a>
      </div>
    </header>
  );
}

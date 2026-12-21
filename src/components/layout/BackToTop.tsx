"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button type="button" className="to-top" onClick={toTop}>
      <ArrowUp />
      Back to top
    </button>
  );
}
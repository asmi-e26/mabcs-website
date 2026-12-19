/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { introParagraphs } from "@/data/home";
import { images } from "@/data/images";
import Reveal from "@/components/ui/Reveal";

type Props = { eyebrow?: string; heading?: ReactNode; paragraphs?: string[] };

export default function About({
  eyebrow = "Introduction",
  heading = (<>Your Trusted Partner in <span>Building Care</span></>),
  paragraphs = introParagraphs,
}: Props) {
  return (
    <section id="about">
      <div className="wrap about">
        <Reveal variant="fade" className="about-media">
          <div className="ring" aria-hidden="true"></div>
          <div className="arch">
            <img src={images.about} alt="MABCS gondola crew cleaning a glass curtain wall" />
          </div>
          <span className="chip">Based in Dubai</span>
        </Reveal>
        <Reveal variant="fade" className="about-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="h">{heading}</h2>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </div>
    </section>
  );
}
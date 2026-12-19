/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, text, image, imageAlt, children }: Props) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero-bg">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="wrap page-hero-inner">
        <span className="eyebrow reveal">{eyebrow}</span>
        <h1 id="page-title" className="h reveal d1">{title}</h1>
        <p className="reveal d2">{text}</p>
        {children && <div className="hero-cta reveal d3">{children}</div>}
      </div>
    </section>
  );
}
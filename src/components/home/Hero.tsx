/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heroChips } from "@/data/home";
import { images } from "@/data/images";
import { services } from "@/data/services";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" style={{ padding: 0 }}>
      <div className="hero-bg">
        <img
          src={images.hero}
          alt="Two technicians on a red suspended gondola cleaning the windows of a modern stone-clad tower"
        />
      </div>
      <div className="wrap hero-inner">
        <div>
          <span className="eyebrow reveal">Professional cleaning & technical maintenance</span>
          <h1 id="hero-title" className="h reveal d1">
            Elevating Cleanliness. <em>Preserving Excellence.</em>
          </h1>
          <p className="lead reveal d2">
            Professional building cleaning, rope access and technical maintenance solutions
            designed to protect, maintain and enhance your property.
          </p>
          <div className="hero-cta reveal d3">
            <a href="/#contact" className="btn btn-primary">
              Request a Quote
              <ArrowRight />
            </a>
            <Link href="/services/" className="btn btn-ghost">Explore Our Services</Link>
          </div>
          <ul className="hero-chips reveal d4" aria-label="Why MABCS">
            {heroChips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
        </div>
        <nav className="hero-panel reveal d4" aria-label="Our services">
          <div className="hero-panel-head">
            <span>What we do</span>
            <span>Booking now</span>
          </div>
          {services.map((s) => (
            <Link key={s.slug} href={s.href} className="hero-svc">
              <img src={s.image} alt="" />
              <div>
                <strong>{s.heroLabel}</strong>
                <small>{s.heroSub}</small>
              </div>
              <ArrowRight />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
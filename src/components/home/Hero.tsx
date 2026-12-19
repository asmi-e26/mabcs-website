/* eslint-disable @next/next/no-img-element */
import { images } from "@/data/images";
import { services } from "@/data/services";
import { heroChips } from "@/data/home";
import { ArrowRight } from "@/components/ui/Icons";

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
          <span className="eyebrow reveal">Dubai &amp; surrounding areas</span>
          <h1 id="hero-title" className="h reveal d1">
            From rooftop tanks to <em>offshore</em> decks.
          </h1>
          <p className="lead reveal d2">
            Mahboob Arif Building Cleaning Services L.L.C. keeps buildings spotless, safe and
            protected — water tanks, facades, paintwork and offshore structures, handled by trained
            crews with the right equipment.
          </p>
          <div className="hero-cta reveal d3">
            <a href="/#contact" className="btn btn-primary">
              Request a site visit
              <ArrowRight />
            </a>
            <a href="/#services" className="btn btn-ghost">
              Explore services
            </a>
          </div>
          <ul className="hero-chips reveal d4" aria-label="Why MABCS">
            {heroChips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
        <nav className="hero-panel reveal d4" aria-label="Our services">
          <div className="hero-panel-head">
            <span>What we do</span>
            <span>Booking now</span>
          </div>
          {services.map((s) => (
            <a key={s.slug} href="/#services" className="hero-svc">
              <img src={s.image} alt="" />
              <div>
                <strong>{s.heroLabel}</strong>
                <small>{s.heroSub}</small>
              </div>
              <ArrowRight />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

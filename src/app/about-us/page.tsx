/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import About from "@/components/home/About";
import PageHero from "@/components/ui/PageHero";
import { aboutParagraphs, certificates, coreValues, hseParagraphs, mission, vision } from "@/data/about";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Building Cleaning Company in Dubai",
  description:
    "MABCS is a Dubai-based company providing specialised building cleaning, rope access and technical maintenance services.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Reliable Partner in Building Cleaning & Maintenance"
        text="Committed to protecting properties, enhancing appearances and delivering professional service through specialised cleaning and maintenance solutions."
        image={images.aboutHero}
        imageAlt="Rope access crew cleaning a high-rise building"
      />

      <About eyebrow="Who we are" heading={<>About <span>MABCS</span></>} paragraphs={aboutParagraphs} />

      <section className="sec-alt">
        <div className="wrap">
          <div className="info-grid">
            <div className="info-card"><h3>Our Vision</h3><p>{vision}</p></div>
            <div className="info-card"><h3>Our Mission</h3><p>{mission}</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head"><h2 className="h">Our Core Values</h2></div>
          <div className="info-grid cols-3">
            {coreValues.map(({ icon: Icon, title, text }) => (
              <div className="info-card" key={title}>
                <span className="ic"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-alt">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Health, safety and environment</span>
            <h2 className="h">Safety Is at the Heart of Everything We Do</h2>
          </div>
          <div className="prose">{hseParagraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      {certificates.length > 0 && (
        <section>
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Certifications and approvals</span>
              <h2 className="h">Our Commitment to Professional Standards</h2>
            </div>
            <div className="cert-row">
              {certificates.map((c) => (
                <a className="cert" key={c.title} href={c.image} target="_blank" rel="noopener noreferrer">
                  <img src={c.image} alt={c.title} loading="lazy" />
                  <span>{c.title}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec-alt">
        <div className="wrap split">
          <div>
            <div className="sec-head">
              <span className="eyebrow">Our team</span>
              <h2 className="h">People Behind Our Performance</h2>
              <p>
                Our workforce brings practical knowledge, dedication and a service-oriented
                approach to every project. From site supervision to specialised cleaning and
                maintenance activities, our teams work together to deliver professional results.
              </p>
            </div>
            <Link href="/contact-us/#contact" className="btn btn-primary">
              Partner With MABCS
              <ArrowRight />
            </Link>
          </div>
          <div className="split-media">
            <img src={images.about} alt="The MABCS team on site" /> {/* later: /img/about/team.jpg */}
          </div>
        </div>
      </section>
    </>
  );
}
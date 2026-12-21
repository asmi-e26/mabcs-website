/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import CtaBand from "@/components/ui/CtaBand";
import FaqAccordion from "@/components/ui/FaqAccordion";
import QuoteLink from "@/components/ui/QuoteLink";
import Reveal from "@/components/ui/Reveal";
import { contact, whatsappLink } from "@/data/contact";
import { services, type Service } from "@/data/services";
import type { Block, ServicePageContent } from "@/data/types";
import { cn } from "@/lib/cn";
import SectionNav from "./SectionNav";

/* ---------- helpers ---------- */

const typeLabel: Record<Block["type"], string> = {
  text: "Details",
  list: "Scope",
  cards: "Services",
  chips: "Coverage",
  steps: "Process",
  faq: "FAQ",
};

function labelFor(block: Block, i: number, page: ServicePageContent) {
  return (
    block.navLabel ??
    page.anchors?.find((a) => a.id === block.id)?.label ??
    (block.type === "text" && i === 0 ? "Overview" : typeLabel[block.type])
  );
}

function Head({ label, heading }: { label: string; heading: string }) {
  return (
    <Reveal variant="fade" className="sp-head">
      <span className="eyebrow">{label}</span>
      <h2 className="h">{heading}</h2>
    </Reveal>
  );
}

/* ---------- block renderer ---------- */

function BlockView({ block, label, service }: { block: Block; label: string; service: string }) {
  switch (block.type) {
    case "text": {
      const [lead, ...rest] = block.paragraphs;
      return (
        <>
          <Head label={label} heading={block.heading} />
          <Reveal variant="fade" className="sp-prose">
            <p className="sp-lead">{lead}</p>
            {rest.length > 0 && (
              <div className="sp-prose-rest">
                {rest.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
          </Reveal>
          {block.scope && (
            <Reveal variant="fade" className="sp-scope">
              <span className="sp-scope-ic">
                <ClipboardCheck />
              </span>
              <div>
                <strong>Scope of services</strong>
                {Array.isArray(block.scope) ? (
                  <ul className="sp-scope-list">
                    {block.scope.map((item) => (
                      <li key={item}>
                        <CircleCheck />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{block.scope}</p>
                )}
              </div>
            </Reveal>
          )}
          {block.cta && (
            <Reveal variant="fade" className="sp-cta">
              <QuoteLink service={service}>
                {block.cta}
                <ArrowRight />
              </QuoteLink>
            </Reveal>
          )}
        </>
      );
    }

    case "list":
      return (
        <>
          <Head label={label} heading={block.heading} />
          <Reveal as="ul" variant="stagger" className="sp-features">
            {block.items.map((item) => (
              <li className="sp-feature" key={item}>
                <CircleCheck />
                <span>{item}</span>
              </li>
            ))}
          </Reveal>
        </>
      );

    case "cards":
      return (
        <>
          <Head label={label} heading={block.heading} />
          <Reveal
            variant="stagger"
            className={cn("sp-cards", block.columns === 3 && "sp-cards--3")}
          >
            {block.items.map((c, i) => (
              <div className="sp-card" key={c.title}>
                <span className="sp-card-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </Reveal>
        </>
      );

    case "chips":
      return (
        <>
          <Head label={label} heading={block.heading} />
          <Reveal as="ul" variant="stagger" className="sp-tiles">
            {block.items.map((item) => (
              <li className="sp-tile" key={item}>
                <CircleCheck />
                {item}
              </li>
            ))}
          </Reveal>
        </>
      );

    case "steps":
      return (
        <>
          <Head label={label} heading={block.heading} />
          <Reveal
            as="ol"
            variant="stagger"
            className={cn("sp-steps", block.items.length % 3 === 0 && "sp-steps--3")}
          >
            {block.items.map((step, i) => (
              <li className="sp-step" key={step.title}>
                <span className="sp-step-k">{i + 1}</span>
                <h3>{step.title}</h3>
                {step.text && <p>{step.text}</p>}
              </li>
            ))}
          </Reveal>
        </>
      );

    case "faq":
      return (
        <>
          <Head label={label} heading={block.heading ?? "Frequently Asked Questions"} />
          <Reveal variant="fade">
            <FaqAccordion items={block.items} />
          </Reveal>
        </>
      );
  }
}

/* ---------- sticky sidebar ---------- */

function Aside({ service }: { service: Service }) {
  const phones = [contact.phones[0], contact.phones[contact.phones.length - 1]];
  return (
    <aside className="sp-aside" aria-label="Request a quotation">
      <div className="sp-quote">
        <span className="eyebrow">Free quotation</span>
        <h3 className="h">{service.cardTitle}</h3>
        <p>
          Tell us about your property. Our team will review your requirements and arrange a site
          assessment where necessary.
        </p>
        <QuoteLink service={service.name} className="btn btn-primary sp-block">
          Request a Quote
          <ArrowRight />
        </QuoteLink>
        <a
          className="btn btn-ghost sp-block"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle />
          WhatsApp Us
        </a>
      </div>

      <div className="sp-contact">
        <h4>Prefer to talk?</h4>
        {phones.map((p) => (
          <a className="sp-contact-row" key={p.tel} href={`tel:${p.tel}`}>
            <span className="sp-contact-ic">
              <Phone />
            </span>
            <span>
              <small>{p.label}</small>
              <strong>{p.display}</strong>
            </span>
          </a>
        ))}
        <a className="sp-contact-row" href={`mailto:${contact.emails[0]}`}>
          <span className="sp-contact-ic">
            <Mail />
          </span>
          <span>
            <small>Email</small>
            <strong>{contact.emails[0]}</strong>
          </span>
        </a>
      </div>
    </aside>
  );
}

/* ---------- page ---------- */

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const service = services.find((s) => s.slug === page.slug)!;
  const sections = page.blocks.map((block, i) => ({
    block,
    id: block.id ?? `sp-${i}`,
    label: labelFor(block, i, page),
  }));
  const related = services.filter((s) => s.slug !== page.slug);

  return (
    <>
      {/* hero */}
      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="sp-hero-bg">
          <img src={page.hero.image} alt={page.hero.imageAlt} />
        </div>
        <div className="wrap sp-hero-inner">
          <nav className="sp-crumbs reveal" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight />
            <Link href="/services/">Services</Link>
            <ChevronRight />
            <span aria-current="page">{service.cardTitle}</span>
          </nav>
          <span className="eyebrow reveal d1">{service.name}</span>
          <h1 id="sp-title" className="h reveal d1">
            {page.hero.h1}
          </h1>
          <p className="reveal d2">{page.hero.text}</p>
          <div className="sp-actions reveal d3">
            <QuoteLink service={service.name}>
              {page.hero.cta}
              <ArrowRight />
            </QuoteLink>
            <a className="btn btn-ghost" href={`tel:${contact.phones[0].tel}`}>
              <Phone />
              Call Our Team
            </a>
          </div>
          <ul className="sp-chips reveal d4" aria-label="Key services">
            {service.cardTags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* sticky section tabs */}
      <SectionNav items={sections.map(({ id, label }) => ({ id, label }))} />

      {/* content + sticky sidebar */}
      <div className="wrap sp-layout">
        <div className="sp-main">
          {sections.map(({ block, id, label }) => (
            <section key={id} id={id} className="sp-sec" aria-label={label}>
              <BlockView block={block} label={label} service={service.name} />
            </section>
          ))}
        </div>
        <Aside service={service} />
      </div>

      {/* other services */}
      <section className="sp-related" aria-labelledby="sp-related-title">
        <div className="wrap">
          <Reveal variant="fade" className="sp-head">
            <span className="eyebrow">More from MABCS</span>
            <h2 id="sp-related-title" className="h">
              Explore Our Other Services
            </h2>
          </Reveal>
          <Reveal variant="stagger" className="sp-related-grid">
            {related.map((s) => (
              <Link key={s.slug} href={s.href} className="sp-rel">
                <img src={s.image} alt="" loading="lazy" />
                <div className="sp-rel-body">
                  <strong>{s.cardTitle}</strong>
                  <span className="sp-rel-go">
                    <ArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading={page.cta.heading}
        text={page.cta.text}
        button={page.cta.button}
        service={service.name}
      />
    </>
  );
}
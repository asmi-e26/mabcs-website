import { ArrowRight, Check } from "lucide-react";
import CtaBand from "@/components/ui/CtaBand";
import FaqAccordion from "@/components/ui/FaqAccordion";
import PageHero from "@/components/ui/PageHero";
import QuoteLink from "@/components/ui/QuoteLink";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";
import type { Block, ServicePageContent } from "@/data/types";
import { cn } from "@/lib/cn";

function Head({ heading }: { heading: string }) {
  return (
    <div className="sec-head">
      <h2 className="h">{heading}</h2>
    </div>
  );
}

function BlockView({ block, service }: { block: Block; service: string }) {
  switch (block.type) {
    case "text":
      return (
        <>
          <Head heading={block.heading} />
          <div className="prose">
            {block.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {block.scope && <p><strong>Scope of services:</strong> {block.scope}</p>}
          </div>
          {block.cta && (
            <div className="cta-actions">
              <QuoteLink service={service}>{block.cta}<ArrowRight /></QuoteLink>
            </div>
          )}
        </>
      );
    case "list":
      return (
        <>
          <Head heading={block.heading} />
          <ul className="checklist">
            {block.items.map((item) => (
              <li key={item}><Check />{item}</li>
            ))}
          </ul>
        </>
      );
    case "cards":
      return (
        <>
          <Head heading={block.heading} />
          <div className={cn("info-grid", block.columns === 3 && "cols-3")}>
            {block.items.map((c) => (
              <div className="info-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </>
      );
    case "chips":
      return (
        <>
          <Head heading={block.heading} />
          <ul className="chip-list">
            {block.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </>
      );
    case "steps":
      return (
        <>
          <Head heading={block.heading} />
          <div className={cn("steps", block.items.length % 3 === 0 && "cols-3")}>
            {block.items.map((step, i) => (
              <div className="step" key={step.title}>
                <div className="k">{i + 1}</div>
                <h3>{step.title}</h3>
                {step.text && <p>{step.text}</p>}
              </div>
            ))}
          </div>
        </>
      );
    case "faq":
      return (
        <>
          <Head heading={block.heading ?? "Frequently Asked Questions"} />
          <FaqAccordion items={block.items} />
        </>
      );
  }
}

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const service = services.find((s) => s.slug === page.slug)!;
  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={page.hero.h1}
        text={page.hero.text}
        image={page.hero.image}
        imageAlt={page.hero.imageAlt}
      >
        <QuoteLink service={service.name}>
          {page.hero.cta}
          <ArrowRight />
        </QuoteLink>
      </PageHero>

      {page.anchors && (
        <nav className="wrap anchor-nav" aria-label="On this page">
          {page.anchors.map((a) => (
            <a key={a.id} href={`#${a.id}`}>{a.label}</a>
          ))}
        </nav>
      )}

      {page.blocks.map((block, i) => (
        <section key={i} id={block.id} className={cn(i % 2 === 1 && "sec-alt")}>
          <div className="wrap">
            <Reveal variant="fade">
              <BlockView block={block} service={service.name} />
            </Reveal>
          </div>
        </section>
      ))}

      <CtaBand
        heading={page.cta.heading}
        text={page.cta.text}
        button={page.cta.button}
        service={service.name}
      />
    </>
  );
}
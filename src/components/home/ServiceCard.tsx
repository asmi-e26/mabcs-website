/* eslint-disable @next/next/no-img-element */
import type { Service } from "@/data/services";
import { ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import ServiceQuoteLink from "./ServiceQuoteLink";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className={cn("card", service.cardClass)}>
      <img
        src={service.image}
        alt={service.cardAlt}
        style={service.cardImgPosition ? { objectPosition: service.cardImgPosition } : undefined}
      />
      <div className="card-top">
        <span className="num">{service.cardNum}</span>
        <span className="card-go" aria-hidden="true">
          <ArrowRight />
        </span>
      </div>
      <div className="card-body">
        <h3 className="h">{service.name}</h3>
        <div className="reveal-txt">
          <div>
            <p>{service.cardDesc}</p>
            <div className="tags">
              {service.cardTags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ServiceQuoteLink service={service.name} />
    </article>
  );
}

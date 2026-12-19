/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card">
      <img
        src={service.image}
        alt={service.cardAlt}
        style={service.cardImgPosition ? { objectPosition: service.cardImgPosition } : undefined}
      />
      <div className="card-top">
        <span className="num">{service.cardNum}</span>
        <span className="card-go" aria-hidden="true"><ArrowRight /></span>
      </div>
      <div className="card-body">
        <h3 className="h">{service.cardTitle}</h3>
        <div className="reveal-txt">
          <div>
            <p>{service.cardDesc}</p>
            <div className="tags">
              {service.cardTags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
      <Link className="quote-link" href={service.href}>
        <span>Explore {service.name}</span>
      </Link>
    </article>
  );
}
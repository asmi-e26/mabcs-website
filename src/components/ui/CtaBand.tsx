import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/contact";
import QuoteLink from "./QuoteLink";

type Props = { heading: string; text?: string; button: string; service?: string };

export default function CtaBand({ heading, text, button, service }: Props) {
  return (
    <section>
      <div className="wrap">
        <div className="cta-band">
          <h2 className="h">{heading}</h2>
          {text && <p>{text}</p>}
          <div className="cta-actions">
            <QuoteLink service={service}>
              {button}
              <ArrowRight />
            </QuoteLink>
            <a className="btn btn-ghost" href={`tel:${contact.phones[0].tel}`}>
              <Phone />
              Call Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
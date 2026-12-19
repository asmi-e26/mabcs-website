/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { Phone, Pin, WhatsApp } from "@/components/ui/Icons";
import { contact, whatsappLink } from "@/data/contact";
import { images } from "@/data/images";
import QuoteForm2 from "./QuoteForm2";

type Props = { eyebrow: string; heading: ReactNode; text: string };

export default function ContactSection2({ eyebrow, heading, text }: Props) {
  return (
    <section id="contact" className="c2" aria-labelledby="contact-title">
      <div className="c2-grid">
        <div className="c2-media">
          <img
            src={images.contact}
            alt="MABCS technician in a hi-vis vest pressure washing a city sidewalk"
          />
          <div className="c2-media-body">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="contact-title" className="h">
              {heading}
            </h2>
            <p>{text}</p>
            <div className="c2-info">
              <a className="c2-info-row" href={`tel:${contact.phones[0].tel}`}>
                <span className="c2-ic"><Phone /></span>
                <div>
                  <strong>Call Our Team</strong>
                  <small>{contact.phones[0].display}</small>
                </div>
              </a>
              <a
                className="c2-info-row"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="c2-ic c2-ic--green"><WhatsApp /></span>
                <div>
                  <strong>WhatsApp</strong>
                  <small>Chat with our sales team</small>
                </div>
              </a>
              <div className="c2-info-row">
                <span className="c2-ic"><Pin /></span>
                <div>
                  <strong>Dubai, UAE</strong>
                  <small>Site assessment arranged where necessary</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <QuoteForm2 />
      </div>
    </section>
  );
}
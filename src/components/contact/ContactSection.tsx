/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { Building, Phone, WhatsApp } from "@/components/ui/Icons";
import { contact, whatsappLink } from "@/data/contact";
import { images } from "@/data/images";
import QuoteForm from "./QuoteForm";
import { MapPin } from "lucide-react";

type Props = { eyebrow: string; heading: ReactNode; text: string };

export default function ContactSection({ eyebrow, heading, text }: Props) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="c-media">
          <img src={images.contact} alt="MABCS technician in a hi-vis vest pressure washing a city sidewalk" />
          <div className="c-media-body">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="contact-title" className="h" style={{ marginTop: 16 }}>{heading}</h2>
            <p>{text}</p>
            <div className="info">
              <a className="info-row" href={`tel:${contact.phones[0].tel}`}>
                <span className="ic"><Phone /></span>
                <div><strong>Call Our Team</strong><small>{contact.phones[0].display}</small></div>
              </a>
              <a className="info-row" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <span className="ic g"><WhatsApp /></span>
                <div><strong>WhatsApp</strong><small>Chat with our sales team</small></div>
              </a>
              <div className="info-row">
                <span className="ic"><MapPin /></span>
                <div><strong>Dubai, UAE</strong><small>Serving building owners and facility managers</small></div>
              </div>
              <div className="info-row">
                <span className="ic g"><Building /></span>
                <div><strong>Site assessment</strong><small>Arranged where necessary after your enquiry</small></div>
              </div>
            </div>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
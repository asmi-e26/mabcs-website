/* eslint-disable @next/next/no-img-element */
import { images } from "@/data/images";
import { Building, Pin } from "@/components/ui/Icons";
import QuoteForm from "./QuoteForm";

export default function ContactSection() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="c-media">
          <img
            src={images.contact}
            alt="MABCS technician in a hi-vis vest pressure washing a city sidewalk"
          />
          <div className="c-media-body">
            <span className="eyebrow">Get in touch</span>
            <h2 id="contact-title" className="h" style={{ marginTop: 16 }}>
              Let&apos;s make it <em>spotless.</em>
            </h2>
            <p>Tell us what you need. We&apos;ll review your request and arrange a site visit.</p>
            <div className="info">
              <div className="info-row">
                <span className="ic">
                  <Pin />
                </span>
                <div>
                  <strong>Dubai, UAE</strong>
                  <small>Serving Dubai and surrounding areas</small>
                </div>
              </div>
              <div className="info-row">
                <span className="ic g">
                  <Building />
                </span>
                <div>
                  <strong>On-site survey</strong>
                  <small>Free assessment before every quotation</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}

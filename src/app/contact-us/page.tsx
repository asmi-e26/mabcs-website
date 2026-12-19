import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactSection from "@/components/contact/ContactSection";
import PageHero from "@/components/ui/PageHero";
import { contact, whatsappLink } from "@/data/contact";
import { images } from "@/data/images";
import ContactSection2 from "@/components/contact/ContactSection2";

export const metadata: Metadata = {
  title: "Contact Building Cleaning Company in Dubai",
  description:
    "Contact MABCS for building cleaning, rope access and technical maintenance in Dubai. Request a free quotation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your Cleaning & Maintenance Requirements"
        text="Whether you require a one-time cleaning service, technical maintenance or a recurring service arrangement, our team is ready to assist you."
        image={images.contactHero}
        imageAlt="MABCS technician at work"
      />

      <section>
        <div className="wrap">
          <div className="info-grid">
            <div className="info-card">
              <span className="ic"><MapPin /></span>
              <h3>Office Address</h3>
              <p>Mahboob Arif Building Cleaning Services L.L.C.</p>
              <p>{contact.address}</p>
            </div>
            <div className="info-card">
              <span className="ic"><Phone /></span>
              <h3>Contact Numbers</h3>
              {contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`}>{p.label}: {p.display}</a>
              ))}
            </div>
            <div className="info-card">
              <span className="ic"><Mail /></span>
              <h3>Email</h3>
              {contact.emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}
            </div>
            <div className="info-card">
              <span className="ic"><MessageCircle /></span>
              <h3>WhatsApp Enquiry</h3>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Chat with our sales team</a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection2
        eyebrow="Enquiry form"
        heading={<>Request a Free <em>Quotation.</em></>}
        text="Complete the enquiry form below and our team will contact you to discuss your requirements."
      />

      {contact.mapEmbedUrl && (
        <section>
          <div className="wrap">
            <div className="sec-head">
              <h2 className="h">Visit Our Office</h2>
            </div>
            <iframe
              className="map-frame"
              src={contact.mapEmbedUrl}
              title="MABCS office location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      )}

      <section className="sec-alt">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h">Serving Customers Across Dubai</h2>
            <p>
              MABCS supports building owners, facility managers and businesses across Dubai.
              Contact our team to confirm service availability at your project location.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
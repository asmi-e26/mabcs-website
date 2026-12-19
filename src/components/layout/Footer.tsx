/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/contact";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { footerQuickLinks, legalLinks, site, socials } from "@/data/site";

export default function Footer() {
  const [sales, , office] = contact.phones;
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <img src={images.logo} alt="MABCS logo" />
            <p>
              Your trusted partner in specialised building cleaning, rope access and technical
              maintenance solutions in Dubai.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              {footerQuickLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={s.href}>{s.cardTitle}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul className="foot-contact">
              <li><MapPin /><span>Dubai, United Arab Emirates</span></li>
              <li><Phone /><a href={`tel:${sales.tel}`}>{sales.display}</a></li>
              <li><Phone /><a href={`tel:${office.tel}`}>{office.display}</a></li>
              <li><Mail /><a href={`mailto:${contact.emails[0]}`}>{contact.emails[0]}</a></li>
            </ul>
            {socials.length > 0 && (
              <>
                <h4 style={{ marginTop: 24 }}>Connect With Us</h4>
                <ul>
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        <div className="big" aria-hidden="true">MABCS</div>
        <div className="legal">
          <span>© {site.year} {site.legalName}. All rights reserved.</span>
          <span className="legal-links">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </span>
          <span>{site.developerCredit}</span>
          <a href="#top" className="to-top"><ArrowUp />Back to top</a>
        </div>
      </div>
    </footer>
  );
}
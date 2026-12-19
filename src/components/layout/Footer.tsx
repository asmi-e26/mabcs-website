/* eslint-disable @next/next/no-img-element */
import { images } from "@/data/images";
import { footerCompanyLinks, site } from "@/data/site";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <img src={images.logo} alt="MABCS logo" />
            <p>
              {site.legalName} — cleaning, painting and facade maintenance across Dubai and its
              surrounding areas.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <a href="/#services">{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {footerCompanyLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>Dubai, United Arab Emirates</li>
            </ul>
          </div>
        </div>
        <div className="big" aria-hidden="true">
          MABCS
        </div>
        <div className="legal">
          <span>
            © {site.year} {site.legalName}
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

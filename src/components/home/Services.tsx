import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function Services({ showHead = true }: { showHead?: boolean }) {
  return (
    <section id="services" className="services">
      <div className="wrap">
        {showHead && (
          <Reveal variant="fade" className="svc-head">
            <div>
              <span className="eyebrow">Our core services</span>
              <h2 className="h">Comprehensive Cleaning & Maintenance Solutions</h2>
            </div>
            <p>Choose a service to see what is included and request a quotation.</p>
          </Reveal>
        )}
        <Reveal variant="stagger" className="bento">
          {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </Reveal>
      </div>
    </section>
  );
}
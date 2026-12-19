import { servicesInCardOrder } from "@/data/services";
import Reveal from "@/components/ui/Reveal";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <Reveal variant="fade" className="svc-head">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="h">
              Five services.
              <br />
              One standard.
            </h2>
          </div>
          <p>From the water you drink to the walls people see — pick a service to start your quote.</p>
        </Reveal>

        <Reveal variant="stagger" className="bento">
          {servicesInCardOrder.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

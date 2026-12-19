/* eslint-disable @next/next/no-img-element */
import { images } from "@/data/images";
import { pillars } from "@/data/home";
import Reveal from "@/components/ui/Reveal";
import { Building, Clock, Drop, Shield } from "@/components/ui/Icons";

const pillarIcons = { shield: Shield, drop: Drop, clock: Clock, building: Building };

export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <Reveal variant="fade" className="about-media">
          <div className="ring" aria-hidden="true"></div>
          <div className="arch">
            <img src={images.about} alt="MABCS gondola crew cleaning a glass curtain wall" />
          </div>
          <span className="chip">Based in Dubai</span>
        </Reveal>
        <Reveal variant="fade" className="about-copy">
          <span className="eyebrow">Who we are</span>
          <h2 className="h">
            Built in Dubai. <span>Growing</span> with it.
          </h2>
          <p>
            MABCS has continued to expand and diversify its services, establishing business
            entities within Dubai and its surrounding areas. Whether it&apos;s a residential tower,
            a commercial complex or an offshore installation, we bring one accountable team for
            cleaning, coating and upkeep.
          </p>
          <Reveal variant="stagger" className="pillars">
            {pillars.map((p) => {
              const Icon = pillarIcons[p.icon];
              return (
                <div className="pillar" key={p.title}>
                  <span className="ic">
                    <Icon />
                  </span>
                  <div>
                    <strong>{p.title}</strong>
                    <small>{p.text}</small>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}

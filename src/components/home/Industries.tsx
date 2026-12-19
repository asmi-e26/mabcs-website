import Reveal from "@/components/ui/Reveal";
import { industries } from "@/data/home";

export default function Industries() {
  return (
    <section className="sec-alt">
      <div className="wrap">
        <Reveal variant="fade" className="sec-head">
          <span className="eyebrow">Industries we serve</span>
          <h2 className="h">Supporting Properties Across Diverse Industries</h2>
          <p>
            MABCS provides specialised cleaning and maintenance solutions tailored to different
            operating environments and property requirements.
          </p>
        </Reveal>
        <Reveal variant="fade">
          <ul className="chip-list">
            {industries.map(({ icon: Icon, label }) => (
              <li key={label}><Icon />{label}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
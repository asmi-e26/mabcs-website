import Reveal from "@/components/ui/Reveal";
import { whyChoose } from "@/data/home";

export default function WhyChoose() {
  return (
    <section id="why">
      <div className="wrap">
        <Reveal variant="fade" className="sec-head">
          <span className="eyebrow">Why choose MABCS?</span>
          <h2 className="h">Built on Safety, Quality and Reliability</h2>
        </Reveal>
        <Reveal variant="stagger" className="pillars cols-3">
          {whyChoose.map(({ icon: Icon, title, text }) => (
            <div className="pillar" key={title}>
              <span className="ic"><Icon /></span>
              <div>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
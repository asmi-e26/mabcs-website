import { processSteps } from "@/data/home";
import Reveal from "@/components/ui/Reveal";

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="wrap">
        <Reveal as="span" variant="fade" className="eyebrow">
          How it works
        </Reveal>
        <Reveal as="h2" variant="fade" className="h">
          Clear process. No surprises.
        </Reveal>
        <Reveal variant="stagger" className="steps">
          {processSteps.map((step, i) => (
            <div className="step" key={step.title}>
              <div className="k">{i + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

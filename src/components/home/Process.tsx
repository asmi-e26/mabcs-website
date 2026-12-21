import type { CSSProperties } from "react";
import { BadgeCheck, ClipboardList, FileText, Handshake, HardHat } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/data/home";

// One icon per step, in the same order as processSteps
const icons = [ClipboardList, FileText, HardHat, BadgeCheck, Handshake];

export default function Process() {
  return (
    <section id="process" className="pr">
      <div className="wrap">
        <Reveal variant="fade" className="pr-head">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="h">A Professional Approach to Every Project</h2>
          </div>
          <p>
            Five clear stages, from the first site assessment to final handover and ongoing
            support.
          </p>
        </Reveal>

        <Reveal variant="fade" className="pr-timeline">
          <div className="pr-line" aria-hidden="true">
            <span className="pr-fill"></span>
          </div>
          <ol className="pr-steps">
            {processSteps.map((step, i) => {
              const Icon = icons[i] ?? ClipboardList;
              return (
                <li className="pr-item" key={step.title} style={{ "--i": i } as CSSProperties}>
                  <span className="pr-node">
                    <Icon />
                  </span>
                  <div className="pr-body">
                    <span className="pr-num">Step {String(i + 1).padStart(2, "0")}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
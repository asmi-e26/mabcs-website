import FaqAccordion from "@/components/ui/FaqAccordion";
import Reveal from "@/components/ui/Reveal";
import { homeFaqs } from "@/data/home";

export default function HomeFaq() {
  return (
    <section className="sec-alt">
      <div className="wrap">
        <Reveal variant="fade" className="sec-head">
          <span className="eyebrow">Frequently asked questions</span>
          <h2 className="h">Common Questions</h2>
        </Reveal>
        <FaqAccordion items={homeFaqs} />
      </div>
    </section>
  );
}
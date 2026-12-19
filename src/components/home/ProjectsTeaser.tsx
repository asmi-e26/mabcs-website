/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

export default function ProjectsTeaser() {
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  return (
    <section>
      <div className="wrap">
        <Reveal variant="fade" className="sec-head">
          <span className="eyebrow">Our projects</span>
          <h2 className="h">Delivering Excellence Across Every Project</h2>
          <p>Explore our portfolio of building cleaning, rope access, water tank cleaning and technical maintenance projects.</p>
          <p>Our work reflects our commitment to professional execution, attention to detail and customer satisfaction.</p>
        </Reveal>
        {featured.length > 0 && (
          <div className="teaser-grid">
            {featured.map((p) => <img key={p.id} src={p.image} alt={p.alt} loading="lazy" />)}
          </div>
        )}
        <Link href="/projects/" className="btn btn-primary">
          View Our Projects
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
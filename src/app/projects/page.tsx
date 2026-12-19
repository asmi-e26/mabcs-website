/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import ProjectGrid from "@/components/projects/ProjectGrid";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import { clients } from "@/data/clients";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Building Cleaning Projects Dubai",
  description:
    "Explore MABCS cleaning and maintenance projects across water tank cleaning, façade cleaning, rope access, painting and industrial services.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="Our Work. Our Commitment."
        text="Explore our cleaning and maintenance projects, reflecting our focus on quality workmanship, professional execution and customer satisfaction."
        image={images.projectsHero}
        imageAlt="MABCS technician working on a building façade"
      />

      <section>
        <div className="wrap">
          <div className="sec-head"><h2 className="h">Explore Our Projects</h2></div>
          <ProjectGrid />
        </div>
      </section>

      <section className="sec-alt">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Our clients</span>
            <h2 className="h">Building Relationships Through Reliable Service</h2>
            <p>
              We believe successful projects are built on clear communication, professional
              execution and long-term customer relationships.
            </p>
          </div>
          {clients.length > 0 && (
            <div className="logo-row">
              {clients.map((c) => <img key={c.name} src={c.logo} alt={c.name} loading="lazy" />)}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        heading="Have a Similar Project in Mind?"
        text="Let our team understand your requirements and develop a suitable cleaning or maintenance solution."
        button="Discuss Your Project"
      />
    </>
  );
}
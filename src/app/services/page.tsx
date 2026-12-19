import type { Metadata } from "next";
import Services from "@/components/home/Services";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Building Cleaning & Maintenance Services Dubai",
  description:
    "Water tank cleaning, façade cleaning, rope access, painting, duct cleaning and industrial cleaning services in Dubai.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive Cleaning & Maintenance Solutions"
        text="Six specialised services for residential, commercial, industrial and marine properties across Dubai."
        image={images.heroes.facade}
        imageAlt="Rope access technician cleaning a building façade"
      />
      <Services showHead={false} />
      <CtaBand
        heading="Not Sure Which Service You Need?"
        text="Tell us about your property and our team will recommend a suitable solution."
        button="Request a Free Quote"
      />
    </>
  );
}
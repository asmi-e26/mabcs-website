import ContactSection from "@/components/contact/ContactSection";
import About from "@/components/home/About";
import HomeFaq from "@/components/home/HomeFaq";
import Hero from "@/components/home/Hero";
import Industries from "@/components/home/Industries";
import Process from "@/components/home/Process";
import ProjectsTeaser from "@/components/home/ProjectsTeaser";
import Services from "@/components/home/Services";
import Ticker from "@/components/home/Ticker";
import WhyChoose from "@/components/home/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Services />
      <WhyChoose />
      <Industries />
      <Process />
      <ProjectsTeaser />
      <HomeFaq />
      <ContactSection
        eyebrow="Get in touch"
        heading={<>Let Us Take Care of <em>Your Property.</em></>}
        text="From routine cleaning to complex technical maintenance, MABCS is ready to support your requirements."
      />
    </>
  );
}
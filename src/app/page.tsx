import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import ContactSection from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Services />
      <Process />
      <ContactSection />
    </>
  );
}

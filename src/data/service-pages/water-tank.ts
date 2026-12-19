import { images } from "../images";
import type { ServicePageContent } from "../types";

export const waterTank: ServicePageContent = {
  slug: "water-tank-cleaning-dubai",
  metaTitle: "Water Tank Cleaning & Disinfection Dubai",
  metaDescription:
    "Professional water tank cleaning and disinfection for residential, commercial and industrial properties in Dubai. Request a quotation from MABCS.",
  hero: {
    h1: "Professional Water Tank Cleaning & Disinfection Services in Dubai",
    text: "Maintain water hygiene and protect your water storage system with professional cleaning and disinfection solutions.",
    cta: "Book Water Tank Cleaning",
    image: images.heroes.water, 
    imageAlt: "Technician cleaning the interior of a water storage tank",
  },
  blocks: [
    {
      type: "text",
      heading: "Clean Water Starts with a Clean Water Tank",
      paragraphs: [
        "Water storage tanks can accumulate sediment, sludge, mineral deposits and microbial contamination over time. Without regular inspection and cleaning, these conditions may affect water quality and the performance of the storage system.",
        "MABCS provides professional water tank cleaning and disinfection services for residential, commercial and industrial properties in Dubai.",
        "Our services are designed to remove accumulated contaminants, improve tank hygiene and support the maintenance of water storage facilities in accordance with applicable requirements.",
      ],
    },
    {
      type: "list",
      heading: "Our Water Tank Cleaning Solutions",
      items: [
        "Water tank inspection and condition assessment.",
        "Removal of accumulated sludge, sediment and deposits.",
        "Internal tank wall and floor cleaning.",
        "Water tank disinfection using suitable products and procedures.",
        "Tank rinsing and post-cleaning inspection.",
        "Coordination of water quality testing where required.",
        "Scheduled preventive cleaning and maintenance arrangements.",
        "Service documentation and completion reporting as agreed.",
      ],
    },
    {
      type: "chips",
      heading: "Types of Water Tanks We Clean",
      items: [
        "GRP Sectional Water Tanks", "Concrete Water Tanks", "Polyethylene Water Tanks",
        "Stainless Steel Water Tanks", "Underground Water Tanks", "Overhead & Rooftop Tanks",
        "Domestic Water Tanks", "Commercial & Industrial Tanks",
      ],
    },
    {
      type: "steps",
      heading: "Our Water Tank Cleaning Process",
      items: [
        { title: "Inspection", text: "Assess tank condition, access and cleaning requirements." },
        { title: "Isolation & Draining", text: "Coordinate safe isolation and removal of stored water." },
        { title: "Cleaning", text: "Remove sludge, deposits and accumulated contaminants." },
        { title: "Disinfection", text: "Apply suitable disinfectants following the required procedure." },
        { title: "Rinsing & Inspection", text: "Complete rinsing and check internal cleanliness." },
        { title: "Handover", text: "Coordinate restoration of service and provide agreed documentation." },
      ],
    },
    {
      type: "text",
      heading: "Protect Your Water Quality and Storage System",
      paragraphs: [
        "Regular water tank cleaning helps reduce contaminant accumulation, maintain water hygiene, identify visible tank defects and support preventive maintenance requirements.",
        "A planned cleaning schedule can also help property managers minimise unexpected maintenance issues and maintain appropriate hygiene standards.",
      ],
    },
    {
      type: "faq",
      items: [
        { q: "How often should water tanks be cleaned in Dubai?", a: "Water tanks should be cleaned according to applicable Dubai Municipality requirements and the property's water safety and maintenance plan. Six-monthly cleaning is a commonly followed schedule, subject to facility-specific requirements." },
        { q: "Do you clean underground water tanks?", a: "Yes. We undertake underground tank cleaning subject to access, isolation and safety assessments." },
        { q: "Will the water supply be interrupted during cleaning?", a: "Temporary isolation may be necessary. Our team coordinates the cleaning schedule with facility management to minimise disruption." },
        { q: "Do you provide water testing?", a: "Water sampling and laboratory testing can be discussed as part of the service requirements." },
        { q: "How much does water tank cleaning cost in Dubai?", a: "Pricing depends on tank capacity, construction, accessibility, condition and the required scope of work." },
      ],
    },
  ],
  cta: {
    heading: "Maintain Cleaner Water Storage with MABCS",
    text: "Contact our team for professional water tank cleaning and disinfection services in Dubai.",
    button: "Request Water Tank Cleaning Quotation",
  },
};
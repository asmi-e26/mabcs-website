import { images } from "../images";
import type { ServicePageContent } from "../types";

export const pipelineDuct: ServicePageContent = {
  slug: "pipeline-disinfection-duct-cleaning",
  metaTitle: "Pipeline Disinfection & Duct Cleaning Dubai",
  metaDescription:
    "Specialised cleaning solutions to support water system hygiene, cleaner ventilation systems and responsible facility maintenance in Dubai.",
  hero: {
    h1: "Pipeline Disinfection & Ventilation Cleaning Services in Dubai",
    text: "Specialised cleaning solutions to support water system hygiene, cleaner ventilation systems and responsible facility maintenance.",
    cta: "Request a Service Quotation",
    image: images.heroes.pipeline,
    imageAlt: "Water pipeline maintenance and HVAC duct cleaning",
  },
  anchors: [
    { label: "Water Pipeline Disinfection", id: "water-pipeline" },
    { label: "AC Duct Cleaning", id: "ac-duct" },
    { label: "Kitchen Duct Cleaning", id: "kitchen-duct" },
  ],
  blocks: [
    {
      type: "text",
      id: "water-pipeline",
      heading: "Professional Water Pipeline Cleaning & Disinfection",
      paragraphs: [
        "Water distribution pipelines can accumulate deposits and microbial contamination during operation, installation or periods of inactivity.",
        "MABCS provides water pipeline disinfection services designed to support the hygiene of domestic and commercial water distribution systems.",
        "Our approach considers the pipeline configuration, material, water system condition and applicable disinfection requirements.",
      ],
      scope: [
        "Pipeline assessment.",
        "Coordinated system isolation.",
        "Flushing.",
        "Suitable disinfection procedures.",
        "Post-treatment flushing.",
        "Coordination of water quality verification where required.",
      ],
      cta: "Enquire About Pipeline Disinfection",
    },
    {
      type: "text",
      id: "ac-duct",
      heading: "Professional AC Duct Cleaning Services in Dubai",
      paragraphs: [
        "Dust, debris and contaminants may accumulate within air conditioning and ventilation systems over time.",
        "MABCS provides AC duct cleaning solutions to help maintain cleaner ventilation pathways and support routine HVAC maintenance.",
        "Our services are suitable for residential buildings, offices and commercial facilities, subject to system accessibility and condition.",
      ],
      scope: [
        "Accessible duct inspection.",
        "Removal of accumulated dust and debris.",
        "Cleaning of accessible duct surfaces.",
        "Selected grille and diffuser cleaning.",
        "Post-cleaning inspection.",
      ],
      cta: "Enquire About AC Duct Cleaning",
    },
    {
      type: "text",
      id: "kitchen-duct",
      heading: "Commercial Kitchen Exhaust & Duct Cleaning",
      paragraphs: [
        "Commercial kitchens generate grease, smoke and airborne residues that can accumulate within extraction systems.",
        "Regular cleaning of kitchen exhaust components helps manage grease buildup and supports responsible hygiene and fire-risk management.",
        "MABCS offers kitchen duct cleaning services for restaurants, hotels, catering facilities and commercial kitchens.",
      ],
      scope: [
        "Kitchen exhaust inspection.",
        "Grease removal.",
        "Accessible exhaust duct cleaning.",
        "Hood and filter cleaning where included.",
        "Post-cleaning documentation.",
      ],
      cta: "Enquire About Kitchen Duct Cleaning",
    },
    {
      type: "chips",
      heading: "Industries We Serve",
      items: [
        "Hotels",
        "Restaurants",
        "Office Buildings",
        "Residential Properties",
        "Industrial Facilities",
        "Commercial Kitchens",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "When is water pipeline disinfection required?",
          a: "Disinfection may be required after new installations, major repairs, prolonged inactivity or identified contamination, depending on applicable requirements.",
        },
        {
          q: "How often should AC ducts be cleaned?",
          a: "Frequency depends on system condition, usage, environmental exposure and facility maintenance requirements.",
        },
        {
          q: "Why is commercial kitchen duct cleaning important?",
          a: "It helps remove accumulated grease and supports hygiene, ventilation maintenance and fire-risk management.",
        },
        {
          q: "Can these services be scheduled outside business hours?",
          a: "Scheduling can be discussed according to operational and site requirements.",
        },
      ],
    },
  ],
  cta: {
    heading: "Maintain Cleaner Water and Ventilation Systems",
    text: "Speak to our team about your pipeline disinfection, AC duct cleaning or kitchen exhaust cleaning requirements.",
    button: "Request a Site Inspection",
  },
};
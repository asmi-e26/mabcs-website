import { images } from "../images";
import type { ServicePageContent } from "../types";

export const facade: ServicePageContent = {
  slug: "facade-cleaning-dubai",
  metaTitle: "Façade Cleaning Dubai: High-Rise & Glass Cleaning",
  metaDescription:
    "Restore your building's appearance with specialised exterior cleaning solutions designed for modern architectural structures in Dubai.",
  hero: {
    h1: "Professional Façade & High-Rise Glass Cleaning in Dubai",
    text: "Restore your building's appearance with specialised exterior cleaning solutions designed for modern architectural structures.",
    cta: "Request a Site Assessment",
    image: images.heroes.facade,
    imageAlt: "Rope access technicians cleaning the glass exterior of a high-rise commercial tower",
  },
  blocks: [
    {
      type: "text",
      heading: "Make Every First Impression Count",
      paragraphs: [
        "Dubai's climate exposes building exteriors to dust, sand, pollution and environmental deposits that can gradually affect their appearance.",
        "MABCS provides specialised façade and external glass cleaning services to help property owners maintain clean, attractive and professionally presented buildings.",
        "Our cleaning approach considers the building's height, architectural design, façade material, accessibility and surrounding environment to determine an appropriate cleaning methodology.",
        "From commercial towers and residential buildings to hotels and shopping centres, we provide exterior cleaning solutions tailored to individual property requirements.",
      ],
    },
    {
      type: "list",
      heading: "Comprehensive Exterior Building Cleaning",
      items: [
        "High-rise external glass cleaning.",
        "Commercial window cleaning.",
        "Curtain wall cleaning.",
        "Aluminium composite panel cleaning.",
        "Exterior cladding cleaning.",
        "Building façade washing.",
        "Suitable surface pressure washing.",
        "Scheduled external building cleaning contracts.",
      ],
    },
    {
      type: "cards",
      heading: "Reaching Challenging Areas Safely and Efficiently",
      columns: 2,
      items: [
        {
          title: "Rope Access Cleaning",
          text: "Suitable for high-rise buildings and difficult-to-reach exterior areas.",
        },
        {
          title: "Cradle & BMU Cleaning",
          text: "Cleaning using suitable building maintenance units where available and approved.",
        },
        {
          title: "Mobile Access Platforms",
          text: "Suitable for accessible building elevations and selected maintenance areas.",
        },
        {
          title: "Ground-Based Cleaning",
          text: "Cleaning methods suitable for accessible lower-level external surfaces.",
        },
      ],
    },
    {
      type: "text",
      heading: "Enhance Appearance. Protect Your Investment.",
      paragraphs: [
        "Professional exterior cleaning improves the visual presentation of buildings, removes accumulated environmental deposits and supports routine inspection of exterior surfaces.",
        "Regular façade maintenance can help identify visible defects at an early stage while maintaining a welcoming environment for occupants, visitors and customers.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "How often should a building façade be cleaned?",
          a: "Cleaning frequency depends on location, environmental exposure, building materials and property presentation requirements.",
        },
        {
          q: "Can you clean high-rise buildings?",
          a: "Yes. We provide specialised cleaning for high-rise structures, subject to site and access assessments.",
        },
        {
          q: "Do you clean aluminium cladding and glass panels?",
          a: "Yes. Cleaning methods are selected based on the surface material and its condition.",
        },
        {
          q: "Do you offer recurring façade cleaning services?",
          a: "Contact our team to discuss scheduled cleaning and annual service arrangements.",
        },
      ],
    },
  ],
  cta: {
    heading: "Give Your Building the Appearance It Deserves",
    text: "Speak to MABCS about a customised exterior building cleaning solution.",
    button: "Get a Façade Cleaning Quote",
  },
};
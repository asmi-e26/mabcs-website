import { images } from "../images";
import type { ServicePageContent } from "../types";

export const ropeAccess: ServicePageContent = {
  slug: "rope-access-services-dubai",
  metaTitle: "Rope Access Services Dubai",
  metaDescription:
    "Access challenging locations with practical and efficient solutions for high-rise building cleaning, repairs and technical maintenance.",
  hero: {
    h1: "Specialised Rope Access & Façade Maintenance Services in Dubai",
    text: "Access challenging locations with practical and efficient solutions for high-rise building cleaning, repairs and technical maintenance.",
    cta: "Discuss Your Maintenance Requirements",
    image: images.heroes.rope,
    imageAlt: "Rope access technician performing external silicone sealing or façade repair work",
  },
  blocks: [
    {
      type: "text",
      heading: "Reaching Heights. Delivering Solutions.",
      paragraphs: [
        "Maintaining high-rise buildings and complex architectural structures requires specialised access techniques and careful planning.",
        "MABCS provides rope access solutions for exterior building cleaning, technical maintenance and repair activities in difficult-to-reach locations.",
        "Rope access can reduce the need for extensive scaffolding in suitable applications, offering a practical approach to selected maintenance works while helping minimise disruption to normal building operations.",
      ],
    },
    {
      type: "cards",
      heading: "Specialised Technical Maintenance Solutions",
      columns: 3,
      items: [
        {
          title: "Silicone Sealing & Joint Maintenance",
          text: "Removal and replacement of deteriorated sealants, sealing of façade joints and maintenance of gaps around external glass and cladding systems to help address weather exposure and water ingress.",
        },
        {
          title: "Glass Replacement & Fixing",
          text: "Removal and replacement of damaged external glass panels, subject to engineering, lifting and site safety requirements.",
        },
        {
          title: "Façade Panel Fixing",
          text: "Maintenance and fixing of external building panels and selected cladding components based on site conditions.",
        },
        {
          title: "Bird Proofing & Spike Installation",
          text: "Installation of suitable bird deterrent systems to reduce bird roosting and associated contamination on building exteriors.",
        },
        {
          title: "High-Rise Painting",
          text: "Exterior painting and selected surface restoration activities using rope access techniques.",
        },
        {
          title: "External Light Fixing",
          text: "Access support for external light fixture installation and maintenance, with electrical works subject to appropriately qualified personnel.",
        },
      ],
    },
    {
      type: "list",
      heading: "Why Choose Rope Access for Building Maintenance?",
      items: [
        "Access to challenging and restricted locations.",
        "Reduced dependence on scaffolding in suitable applications.",
        "Flexibility for targeted repair and maintenance activities.",
        "Potentially reduced setup time and operational disruption.",
        "Practical solutions for complex building geometries.",
        "Suitability for recurring high-rise maintenance requirements.",
      ],
    },
    {
      type: "text",
      heading: "Safety-Driven Work at Height",
      paragraphs: [
        "Our rope access approach focuses on site assessment, appropriate access equipment, risk management, supervision and planned execution.",
        "Every assignment is evaluated according to its technical requirements, environmental conditions and applicable work-at-height safety procedures.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "What is industrial rope access?",
          a: "Industrial rope access is a specialised method of reaching elevated or difficult-to-access work areas using suitable rope systems and safety equipment.",
        },
        {
          q: "Is rope access more economical than scaffolding?",
          a: "For certain cleaning and maintenance assignments, rope access can reduce equipment setup and access-related costs. The most suitable method depends on project requirements.",
        },
        {
          q: "Do you provide silicone sealing for high-rise buildings?",
          a: "Yes. We provide selected external joint sealing and silicone replacement services.",
        },
        {
          q: "Can rope access be used for glass replacement?",
          a: "It may be used as part of an approved access and installation methodology, depending on glass size, weight, building design and lifting requirements.",
        },
      ],
    },
  ],
  cta: {
    heading: "Professional Solutions for Hard-to-Reach Places",
    text: "Contact MABCS for rope access cleaning and technical maintenance requirements.",
    button: "Request a Technical Site Visit",
  },
};
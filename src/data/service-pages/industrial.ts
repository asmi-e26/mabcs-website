import { images } from "../images";
import type { ServicePageContent } from "../types";

export const industrial: ServicePageContent = {
  slug: "industrial-offshore-cleaning",
  metaTitle: "Industrial Cleaning Services Dubai",
  metaDescription:
    "Professional cleaning solutions for demanding industrial environments, warehouses, marine vessels and offshore facilities in Dubai.",
  hero: {
    h1: "Specialised Industrial, Marine & Offshore Cleaning Services",
    text: "Professional cleaning solutions for demanding industrial environments, warehouses, marine vessels and offshore facilities.",
    cta: "Discuss Your Industrial Cleaning Project",
    image: images.heroes.industrial,
    imageAlt: "Industrial warehouse cleaning and marine offshore rope access cleaning",
  },
  blocks: [
    {
      type: "text",
      heading: "Cleaning Solutions for Demanding Industrial Environments",
      paragraphs: [
        "Industrial facilities require cleaning methods that consider operational activities, equipment, surface conditions and workplace safety.",
        "MABCS provides specialised industrial cleaning solutions designed to support facility cleanliness and ongoing maintenance requirements.",
        "Our approach focuses on understanding the operational environment and selecting appropriate cleaning methods for the agreed scope of work.",
      ],
    },
    {
      type: "text",
      heading: "Professional Warehouse Cleaning Services in Dubai",
      paragraphs: [
        "Warehouses and logistics facilities are exposed to dust, dirt, vehicle movement and operational residues that can accumulate over time.",
        "MABCS provides warehouse cleaning and suitable pressure washing services to help maintain cleaner and professionally managed industrial spaces.",
      ],
      scope: [
        "Warehouse floor cleaning.",
        "Jet washing.",
        "Cleaning of accessible internal and external surfaces.",
        "Removal of accumulated dirt.",
        "Scheduled warehouse cleaning arrangements.",
      ],
    },
    {
      type: "text",
      heading: "Specialised Marine & Offshore Cleaning Solutions",
      paragraphs: [
        "Marine and offshore assets operate in challenging environments where salt exposure, weather conditions and limited accessibility create unique cleaning requirements.",
        "MABCS offers specialised cleaning services for marine vessels and selected offshore facilities using rope access and other appropriate cleaning techniques.",
        "Our approach considers vessel access, operational restrictions, environmental requirements and site-specific safety procedures.",
      ],
    },
    {
      type: "chips",
      heading: "Facilities We Support",
      items: [
        "Industrial Facilities",
        "Warehouses & Distribution Centres",
        "Manufacturing Facilities",
        "Commercial Marine Vessels",
        "Offshore Supply Vessels",
        "Selected Offshore Installations",
      ],
    },
    {
      type: "text",
      heading: "Responsible Cleaning in Complex Environments",
      paragraphs: [
        "Industrial and offshore cleaning requires coordination with facility operators and careful consideration of working conditions.",
        "MABCS focuses on site-specific assessments, appropriate equipment, safe access arrangements and planned execution to support responsible service delivery.",
        "Project requirements, permits, personnel qualifications and environmental restrictions are reviewed before undertaking specialised assignments.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "Do you provide warehouse pressure washing in Dubai?",
          a: "Yes. Suitable jet washing and warehouse cleaning services are available based on surface conditions and site requirements.",
        },
        {
          q: "Do you undertake offshore vessel cleaning?",
          a: "MABCS offers marine and offshore cleaning services, subject to project scope, access and relevant approvals.",
        },
        {
          q: "Can cleaning be performed during industrial operations?",
          a: "This depends on operational risks and site conditions. Cleaning activities are coordinated with facility management.",
        },
        {
          q: "Do you provide recurring industrial cleaning services?",
          a: "Recurring cleaning schedules can be discussed according to facility requirements.",
        },
      ],
    },
  ],
  cta: {
    heading: "Specialised Cleaning for Challenging Environments",
    text: "Contact MABCS to discuss a customised industrial, warehouse or offshore cleaning solution.",
    button: "Request an Industrial Cleaning Proposal",
  },
};
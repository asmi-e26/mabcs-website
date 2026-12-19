import { images } from "../images";
import type { ServicePageContent } from "../types";

export const painting: ServicePageContent = {
  slug: "painting-contractors-dubai",
  metaTitle: "Building Painting Contractors Dubai",
  metaDescription:
    "Enhance your property's appearance and maintain its surfaces with professional painting and restoration solutions in Dubai.",
  hero: {
    h1: "Professional Painting & Civil Maintenance Services in Dubai",
    text: "Enhance your property's appearance and maintain its surfaces with professional painting and restoration solutions.",
    cta: "Get a Painting Quotation",
    image: images.heroes.painting,
    imageAlt: "High-rise exterior painting and commercial interior painting",
  },
  blocks: [
    {
      type: "text",
      heading: "Transform, Restore and Protect Your Property",
      paragraphs: [
        "Painted surfaces are constantly exposed to weather, moisture, dust and everyday wear. Over time, deterioration can affect both the appearance and condition of a property.",
        "MABCS provides professional interior and exterior painting services for residential, commercial and industrial properties.",
        "Our services combine appropriate surface preparation, suitable coating selection and careful application to achieve a consistent and professional finish.",
        "We also undertake selected plastering and civil maintenance works to address surface deterioration and support ongoing property upkeep.",
      ],
    },
    {
      type: "cards",
      heading: "Scope of Services",
      columns: 3,
      items: [
        {
          title: "Interior Painting",
          text: "Painting of offices, residential units and commercial interiors.",
        },
        {
          title: "Exterior Painting",
          text: "External building painting suitable for prevailing environmental conditions.",
        },
        {
          title: "High-Rise Painting",
          text: "Painting of difficult-to-reach building elevations using suitable access methods.",
        },
        {
          title: "Commercial Painting",
          text: "Painting solutions for business premises and commercial facilities.",
        },
        {
          title: "Industrial Painting",
          text: "Surface painting for selected warehouse and industrial applications.",
        },
        {
          title: "Plaster Works",
          text: "Plastering and repair of deteriorated wall surfaces.",
        },
        {
          title: "Surface Preparation",
          text: "Cleaning, scraping, filling and preparation before painting.",
        },
        {
          title: "Repainting & Restoration",
          text: "Renewal of faded and deteriorated painted surfaces.",
        },
      ],
    },
    {
      type: "steps",
      heading: "Our Painting Process",
      items: [
        { title: "Site inspection and surface assessment." },
        { title: "Selection of suitable materials and coating systems." },
        { title: "Surface cleaning, preparation and repairs." },
        { title: "Primer and paint application as specified." },
        { title: "Final inspection, cleaning and handover." },
      ],
    },
    {
      type: "text",
      heading: "More Than Just a Fresh Coat of Paint",
      paragraphs: [
        "Professional painting enhances the visual appeal of a property, helps protect suitable surfaces against environmental exposure and supports long-term property maintenance.",
        "With the right surface preparation and coating system, painting can help reduce premature deterioration and maintain a consistent building appearance.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          q: "Do you undertake high-rise exterior painting?",
          a: "Yes. High-rise painting can be carried out using suitable rope access methods, subject to site assessment.",
        },
        {
          q: "Do you repair damaged plaster before painting?",
          a: "Selected plaster repairs and surface preparation can be included within the agreed painting scope.",
        },
        {
          q: "How much does building painting cost?",
          a: "Pricing depends on the surface area, existing condition, coating specification, access requirements and project complexity.",
        },
        {
          q: "Can painting be scheduled around business operations?",
          a: "Work schedules can be discussed to minimise disruption to occupants and commercial activities.",
        },
      ],
    },
  ],
  cta: {
    heading: "Refresh Your Property with Professional Painting Solutions",
    button: "Request a Painting Site Assessment",
  },
};
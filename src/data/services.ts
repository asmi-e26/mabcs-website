import { images } from "./images";

export type Service = {
  slug: string;
  href: string;
  name: string;          // full name (form value, page eyebrow)
  cardTitle: string;     // short title (cards, menu, footer, ticker)
  heroLabel: string;
  heroSub: string;
  pickLabel: string;     // quote form tile
  image: string;
  cardNum: string;
  cardAlt: string;
  cardDesc: string;
  cardTags: string[];
  cardImgPosition?: string;
};

const s = (slug: string) => `/${slug}/`;

export const services: Service[] = [
  {
    slug: "water-tank-cleaning-dubai",
    href: s("water-tank-cleaning-dubai"),
    name: "Water Tank Cleaning",
    cardTitle: "Water Tank Cleaning",
    heroLabel: "Water Tank Cleaning",
    heroSub: "Cleaning and disinfection",
    pickLabel: "Water Tank",
    image: images.water,
    cardNum: "01 / Water",
    cardAlt: "Crew servicing the outlet of a corrugated steel water tank",
    cardDesc:
      "Professional cleaning and disinfection of water storage tanks to support water hygiene and regulatory compliance.",
    cardTags: ["Disinfection", "Sludge removal", "GRP and concrete tanks"],
    cardImgPosition: "center 30%",
  },
  {
    slug: "facade-cleaning-dubai",
    href: s("facade-cleaning-dubai"),
    name: "Façade & Glass Cleaning",
    cardTitle: "Façade & Glass Cleaning",
    heroLabel: "Façade & Glass",
    heroSub: "High-rise exterior cleaning",
    pickLabel: "Façade & Glass",
    image: images.facade,
    cardNum: "02 / Façade",
    cardAlt: "Rope access technician cleaning a granite façade",
    cardDesc:
      "Specialised external building and window cleaning for commercial properties and high-rise structures.",
    cardTags: ["High-rise glass", "Rope access", "Cradle and BMU"],
  },
  {
    slug: "rope-access-services-dubai",
    href: s("rope-access-services-dubai"),
    name: "Rope Access & Technical Maintenance",
    cardTitle: "Rope Access & Maintenance",
    heroLabel: "Rope Access",
    heroSub: "Sealing, glass and repairs",
    pickLabel: "Rope Access",
    image: images.maintenance,
    cardNum: "03 / Rope Access",
    cardAlt: "Technician on a boom lift maintaining a building façade",
    cardDesc:
      "Efficient access solutions for challenging maintenance, sealing, glass replacement and exterior repair works.",
    cardTags: ["Silicone sealing", "Glass replacement", "Bird proofing"],
  },
  {
    slug: "painting-contractors-dubai",
    href: s("painting-contractors-dubai"),
    name: "Painting & Civil Maintenance",
    cardTitle: "Painting & Civil Maintenance",
    heroLabel: "Painting & Civil",
    heroSub: "Interior and exterior finishes",
    pickLabel: "Painting & Civil",
    image: images.painting,
    cardNum: "04 / Painting",
    cardAlt: "Paint rollers applying green, red, orange and blue stripes to a wall",
    cardDesc:
      "Interior and exterior painting, plaster repairs and surface restoration for different property types.",
    cardTags: ["Interior", "Exterior", "Plaster works"],
  },
  {
    slug: "pipeline-disinfection-duct-cleaning",
    href: s("pipeline-disinfection-duct-cleaning"),
    name: "Pipeline Disinfection & Duct Cleaning",
    cardTitle: "Pipeline & Duct Cleaning",
    heroLabel: "Pipeline & Duct",
    heroSub: "Water, AC and kitchen systems",
    pickLabel: "Pipeline & Duct",
    image: images.pipeline,
    cardNum: "05 / Pipeline",
    cardAlt: "Technician inspecting an air conditioning duct",
    cardDesc:
      "Water pipeline disinfection, AC duct cleaning and kitchen ventilation cleaning solutions.",
    cardTags: ["Pipeline disinfection", "AC ducts", "Kitchen exhaust"],
  },
  {
    slug: "industrial-offshore-cleaning",
    href: s("industrial-offshore-cleaning"),
    name: "Industrial & Offshore Cleaning",
    cardTitle: "Industrial & Offshore Cleaning",
    heroLabel: "Industrial & Offshore",
    heroSub: "Warehouses, vessels, platforms",
    pickLabel: "Industrial & Offshore",
    image: images.offshore,
    cardNum: "06 / Industrial",
    cardAlt: "Offshore crane barge beside a rig at sunset",
    cardDesc:
      "Specialised cleaning services for warehouses, industrial facilities, marine vessels and offshore assets.",
    cardTags: ["Warehouses", "Marine vessels", "Offshore"],
  },
];

export const multipleService = {
  name: "Multiple services",
  pickLabel: "Multiple / Not sure",
  image: images.multiple,
};
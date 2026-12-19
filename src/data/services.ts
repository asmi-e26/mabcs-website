import { images } from "./images";

export type Service = {
  slug: string;
  /** Value sent with the quote form and shown in headings */
  name: string;
  image: string;
  /** Hero side-panel */
  heroLabel: string;
  heroSub: string;
  /** Quote form tile label */
  pickLabel: string;
  /** Bento card */
  cardNum: string;
  cardAlt: string;
  cardDesc: string;
  cardTags: string[];
  cardImgPosition?: string;
  cardClass?: "tall" | "wide";
};

export const services: Service[] = [
  {
    slug: "water-tank-cleaning",
    name: "Water Tank Cleaning",
    image: images.water,
    heroLabel: "Water Tank Cleaning",
    heroSub: "Disinfection & sludge removal",
    pickLabel: "Water Tank",
    cardNum: "01 / Water",
    cardAlt: "Crew servicing the outlet of a corrugated steel water tank",
    cardDesc:
      "Draining, sludge removal, pressure washing and full disinfection of rooftop and underground tanks.",
    cardTags: ["Disinfection", "Sludge removal"],
    cardImgPosition: "center 30%",
  },
  {
    slug: "facade-cleaning",
    name: "Facade Cleaning",
    image: images.facade,
    heroLabel: "Facade Cleaning",
    heroSub: "Glass, stone & cladding",
    pickLabel: "Facade Cleaning",
    cardNum: "02 / Facade",
    cardAlt: "Rope access technician cleaning a granite facade",
    cardDesc:
      "Glass, cladding and stone facades cleaned by rope access and gondola teams — removing dust, sand and salt so your building shines on the skyline.",
    cardTags: ["Rope access", "Gondola / BMU", "High-rise"],
    cardClass: "tall",
  },
  {
    slug: "painting",
    name: "Painting",
    image: images.painting,
    heroLabel: "Painting",
    heroSub: "Interior & exterior finishes",
    pickLabel: "Painting",
    cardNum: "03 / Paint",
    cardAlt: "Paint rollers applying green, red, orange and blue stripes to a wall",
    cardDesc:
      "Interior and exterior painting with proper surface prep and coatings built for UAE sun and humidity.",
    cardTags: ["Exterior", "Interiors"],
  },
  {
    slug: "facade-technical-maintenance",
    name: "Facade Technical Maintenance",
    image: images.maintenance,
    heroLabel: "Facade Maintenance",
    heroSub: "Sealants, glazing & repairs",
    pickLabel: "Facade Maintenance",
    cardNum: "04 / Technical",
    cardAlt: "Technician on a boom lift maintaining a building facade",
    cardDesc:
      "Sealant replacement, panel repairs, glazing fixes and inspections that stop leaks before they start.",
    cardTags: ["Sealants", "Glazing"],
  },
  {
    slug: "offshore-cleaning",
    name: "Offshore Cleaning",
    image: images.offshore,
    heroLabel: "Offshore Cleaning",
    heroSub: "Rigs, vessels & platforms",
    pickLabel: "Offshore",
    cardNum: "05 / Offshore",
    cardAlt: "Offshore crane barge beside a rig at sunset",
    cardDesc:
      "Industrial cleaning for platforms, vessels and marine structures — deck washing and degreasing.",
    cardTags: ["Platforms", "Vessels"],
    cardClass: "wide",
  },
];

/** The bento grid shows services in a different order than the list above. */
export const serviceCardOrder = [
  "facade-cleaning",
  "water-tank-cleaning",
  "painting",
  "facade-technical-maintenance",
  "offshore-cleaning",
];

export const servicesInCardOrder = serviceCardOrder.map(
  (slug) => services.find((s) => s.slug === slug)!,
);

/** Extra option in the quote form */
export const multipleService = {
  name: "Multiple services",
  pickLabel: "Multiple / Not sure",
  image: images.multiple,
};

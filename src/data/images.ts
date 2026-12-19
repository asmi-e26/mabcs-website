const BLOB = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com";

export const images = {
  // Still hosted remotely. Move into /public/img when you have the files.
  logo: `${BLOB}/logox-pvHWhPu3nZS85N8sCHExxhsHibiUu1.png`,
  hero: "/img/facade.png",

  // About and contact
  about: "/img/about/home-about.png",
  aboutHero: "/img/about/about-hero.jpg",
  contact: "/img/contact/contact-section.jpg",
  contactHero: "/img/contact/contact-hero.jpg",

  // Projects
  projectsHero: "/img/project/project-hero.jpg",

  // Service cards, header panel and quote form
  water: "/img/services/water-tank-card.png",
  facade: "/img/services/facade-card.png",
  maintenance: "/img/services/rope-access-card.png",
  painting: "/img/services/painting-card.jpg",
  pipeline: "/img/services/pipeline-duct.jpg",
  offshore: "/img/services/offshore-card.png",
  multiple: "/img/services/multiple-services.png",

  // Service page heroes
  heroes: {
    water: "/img/services/water-tank-cleaning-dubai-hero.jpg",
    facade: "/img/services/facade-cleaning-dubai-hero.jpg",
    rope: "/img/services/rope-access-services-dubai-hero.jpg",
    painting: "/img/services/painting-contractors-dubai-hero.jpg",
    pipeline: "/img/services/pipeline-disinfection-duct-cleaning-hero.jpg",
    industrial: "/img/services/industrial-offshore-cleaning-hero.jpg",
  },
} as const;
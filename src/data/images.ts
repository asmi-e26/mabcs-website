const BLOB = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com";

export const images = {
  logo: `${BLOB}/logox-pvHWhPu3nZS85N8sCHExxhsHibiUu1.png`,
  hero: `${BLOB}/Homepage-4n0LFBbMokQKRBWKRBnzlDuTJ0PLbl.jpg`,
  contact: `${BLOB}/Contact-gRsfJGtZEA7oKlF1gpA30H43dhs9El.jpg`,
  multiple: `${BLOB}/Multple-G5qtCXwHLCgxAZceW1PfR9IYfIZfeN.png`,
  /** Local file: place it at /public/img/facade.png */
  about: "/img/facade.png",
  water: `${BLOB}/Water%20Tank%20cleaning-3OcrbK4xq4Od4NhExSo2VLtKpT8CwY.png`,
  facade: `${BLOB}/Facade%20Cleaning-cs0WQ7ZT3Bc2yZAuTvZm6T1kIa24Pz.png`,
  painting: `${BLOB}/Painting-JL5Vu0vg6JLMY4vr2fZkXpJal9w19j.jpg`,
  maintenance: `${BLOB}/Facade%20Technical%20maintenace-At4XYiwn52uI9LeL6VSZqSVkB0eXQX.png`,
  offshore: `${BLOB}/Offshore%20cleaning-0QNuQDEEp5fWEKfyqincMsmpdMW21K.png`,
} as const;

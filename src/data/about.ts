import { Handshake, Medal, ShieldCheck, Target, UserCheck, Users } from "lucide-react";

export const aboutParagraphs = [
  "Mahboob Arif Building Cleaning Services L.L.C. (MABCS) is a Dubai-based company providing specialised building cleaning, rope access and technical maintenance services.",
  "We understand that a well-maintained property reflects the professionalism of its owners and occupants. Our approach combines practical expertise, suitable equipment and planned execution to deliver cleaning and maintenance solutions that meet the unique requirements of every facility.",
  "Our diverse service portfolio enables us to support residential buildings, commercial properties, industrial facilities and offshore environments through a single service partner.",
  "We are committed to developing lasting customer relationships through quality workmanship, responsible operations and dependable service delivery.",
];

export const vision =
  "To become a trusted name in specialised cleaning and building maintenance across the UAE, recognised for safety, quality and service excellence.";
export const mission =
  "To deliver reliable, efficient and responsible cleaning and maintenance solutions that protect our customers' assets and create cleaner, safer environments.";

export const coreValues = [
  { icon: ShieldCheck, title: "Safety", text: "Protecting our workforce, customers and surrounding environments." },
  { icon: Medal, title: "Integrity", text: "Conducting our business with honesty and accountability." },
  { icon: Target, title: "Quality", text: "Maintaining attention to detail throughout every assignment." },
  { icon: Handshake, title: "Reliability", text: "Delivering services in accordance with agreed commitments." },
  { icon: Users, title: "Teamwork", text: "Working together to achieve efficient and consistent results." },
  { icon: UserCheck, title: "Customer Focus", text: "Understanding customer needs and delivering suitable solutions." },
];

export const hseParagraphs = [
  "Cleaning and maintenance activities, particularly those involving work at height, require careful planning and responsible execution.",
  "At MABCS, our approach emphasises risk awareness, appropriate personal protective equipment, suitable work methods and site-specific safety procedures.",
  "We strive to minimise disruption to building occupants and surrounding operations while maintaining responsible working practices.",
];

/** Add only documents the client can prove are valid. Leave empty until then. */
export const certificates: { title: string; image: string }[] = [
  // { title: "Trade Licence", image: "/certificates/trade-licence.jpg" },
];
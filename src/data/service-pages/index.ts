import type { ServicePageContent } from "../types";
import { facade } from "./facade";


import { industrial } from "./industrial";
import { painting } from "./painting";
import { pipelineDuct } from "./pipeline-duct";
import { ropeAccess } from "./rope-access";
import { waterTank } from "./water-tank";

export const servicePages: ServicePageContent[] = [
  waterTank,
  facade,
  ropeAccess,
  painting,
  pipelineDuct,
  industrial,
];
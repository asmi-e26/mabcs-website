// sitemap.ts
import type { MetadataRoute } from "next";
import { services } from "@/data/services";

const base = "https://mabcsllc.com";

export const dynamic ="force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about-us/", "/services/", ...services.map((s) => s.href), "/projects/", "/contact-us/"];
  return paths.map((p) => ({ url: base + p }));
}
export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "water-tank", label: "Water Tank" },
  { id: "facade", label: "Façade Cleaning" },
  { id: "rope-access", label: "Rope Access" },
  { id: "painting", label: "Painting" },
  { id: "industrial-marine", label: "Industrial & Marine" },
] as const;

export type Project = {
  id: string;
  title: string;
  category: Exclude<(typeof projectCategories)[number]["id"], "all">;
  image: string;
  alt: string;
  featured?: boolean; // shown on the home page (max 6)
};

/** Add real projects here. Example:
 *  { id: "tank-1", title: "GRP Tank Cleaning", category: "water-tank",
 *    image: "/img/projects/water-tank-1.jpg", alt: "Technician cleaning a GRP tank", featured: true }
 */
export const projects: Project[] = [
  { id: "water-tank-1", title: "Water Tank Cleaning", category: "water-tank", image: "/img/project/water-tank-1.jpg", alt: "Water tank cleaning project", featured: true },
  { id: "facade-1", title: "Façade Cleaning", category: "facade", image: "/img/project/facade-1.jpg", alt: "Façade cleaning project", featured: true },
  { id: "rope-access-1", title: "Rope Access Maintenance", category: "rope-access", image: "/img/project/rope-access-1.jpg", alt: "Rope access maintenance project", featured: true },
  { id: "painting-1", title: "Painting Project", category: "painting", image: "/img/project/painting-1.jpg", alt: "Building painting project", featured: true },
  { id: "painting-2", title: "Painting Project", category: "painting", image: "/img/project/painting-2.jpg", alt: "Building painting project", featured: true },
  { id: "industrial-marine-1", title: "Industrial & Marine Cleaning", category: "industrial-marine", image: "/img/project/industrial-marine-1.jpg", alt: "Industrial and marine cleaning project", featured: true },
];
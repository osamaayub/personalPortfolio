import { links } from "@/data/data";
import type { ProjectCategory } from "@/lib/project-category";

export type SectionName = (typeof links)[number]["name"];


export type PublicProject = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  url: string;
  github: string;
  featured: boolean;
  category: ProjectCategory;
};

export type ProjectCategory = "Full Stack" | "Mobile" | "Frontend";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  highlights: string[];
  website?: string;
};
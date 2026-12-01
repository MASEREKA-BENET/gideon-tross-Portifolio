export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  overview: string;
  problem: string;
  solution: string;
  contributions: string;
  features: string[];
  technologies: string[];
  gallery: string[];
  status: string;
  liveUrl?: string;
  sourceUrl?: string;
};

// Intentionally empty until Gideon supplies confirmed project information.
export const projects: Project[] = [];
export const projectPlaceholders = Array.from({ length: 6 }, (_, index) => index + 1);

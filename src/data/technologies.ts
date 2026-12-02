import type { LucideIcon } from "lucide-react";
import { Braces, Code2, Database, FileSpreadsheet, PanelsTopLeft, Server } from "lucide-react";

export type Technology = { name: string; mark: string };
export type TechnologyCategory = { title: string; icon: LucideIcon; technologies: Technology[] };

export const technologyCategories: TechnologyCategory[] = [
  { title: "Frontend Development", icon: PanelsTopLeft, technologies: [{ name: "HTML", mark: "5" }, { name: "CSS", mark: "3" }, { name: "JavaScript", mark: "JS" }] },
  { title: "Backend Development", icon: Server, technologies: [{ name: "PHP", mark: "PHP" }, { name: "Node.js", mark: "JS" }] },
  { title: "Programming Languages", icon: Braces, technologies: [{ name: "Python", mark: "Py" }] },
  { title: "Databases", icon: Database, technologies: [{ name: "SQLite", mark: "SQL" }, { name: "MySQL", mark: "My" }] },
  { title: "Data and Productivity Tools", icon: FileSpreadsheet, technologies: [{ name: "Microsoft Excel", mark: "X" }] },
];

export const confirmedTechnologyCount = technologyCategories.reduce((total, category) => total + category.technologies.length, 0);

export const technologyMarks: Record<string, LucideIcon> = {
  HTML: Code2,
  CSS: Code2,
  JavaScript: Braces,
  PHP: Code2,
  "Node.js": Server,
  Python: Braces,
  SQLite: Database,
  MySQL: Database,
  "Microsoft Excel": FileSpreadsheet,
};

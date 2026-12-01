import { BarChart3, Code2, Database, PanelsTopLeft, type LucideIcon } from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  { title: "Frontend Development", description: "Building responsive and user-friendly web interfaces.", icon: PanelsTopLeft },
  { title: "Web Application Development", description: "Developing practical web-based solutions.", icon: Code2 },
  { title: "Dashboard Development", description: "Creating structured dashboards and reports.", icon: BarChart3 },
  { title: "Database-Driven Applications", description: "Using database technologies to organize application data.", icon: Database },
];

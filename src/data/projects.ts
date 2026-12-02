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
  relatedProjects?: string[];
};

export const projects: Project[] = [
  {
    slug: "african-ark-college-management-system",
    title: "African Ark College Management System",
    subtitle: "A role-based college management platform",
    coverImage: "/images/african-ark-management-system.png",
    overview:
      "A database-driven management system for African Ark College of Management Sciences, Uganda, bringing student, academic, finance, registry, and administration workflows into one web application.",
    problem:
      "College administration spans multiple roles and services that need coordinated, secure access for staff, students, and applicants.",
    solution:
      "A Next.js application with role-specific workspaces and integrated academic, financial, and administrative workflows, backed by Supabase PostgreSQL, Auth, and private Storage.",
    contributions:
      "Developed the college management application and its role-aware workflows.",
    features: [
      "Student, Academic Staff, Registry, Finance, and Administration workspaces",
      "Student sign-in, applications, and admissions workflows",
      "Academic records and Registry transcript workflows",
      "Finance and administrative workflows with role-based permissions",
      "Multi-factor authentication for sensitive staff roles",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    gallery: ["/images/african-ark-management-system.png"],
    status: "Live",
    liveUrl: "https://african-ark-sms-peach.vercel.app",
    sourceUrl: "https://github.com/MASEREKA-BENET/SMS",
  },
];

export const projectPlaceholders = Array.from({ length: Math.max(0, 6 - projects.length) }, (_, index) => index + 1);

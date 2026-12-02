import { confirmedTechnologyCount } from "@/data/technologies";

export type PortfolioStatistic = { id: string; label: string; description: string; value: number | null };

// Unknown totals remain null and render as a dash until verified.
export const portfolioStatistics: PortfolioStatistic[] = [
  { id: "projects", label: "Projects completed", description: "Confirmed completed projects", value: null },
  { id: "technologies", label: "Technologies in toolkit", description: "Confirmed technologies listed", value: confirmedTechnologyCount },
  { id: "certificates", label: "Certificates earned", description: "Confirmed certificates", value: null },
  { id: "hackathons", label: "Hackathon achievements", description: "Confirmed achievements", value: null },
];

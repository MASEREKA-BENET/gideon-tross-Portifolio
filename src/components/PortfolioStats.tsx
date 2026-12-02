import { BarChart3, Award, BriefcaseBusiness, Code2 } from "lucide-react";
import { portfolioStatistics } from "@/data/statistics";
import { AnimatedStat } from "@/components/AnimatedStat";
import { Reveal } from "@/components/Reveal";

const icons = [BriefcaseBusiness, Code2, Award, BarChart3];

export function PortfolioStats() {
  return (
    <div className="portfolio-stats">
      <div className="stats-heading"><span className="section-kicker">A FEW MILESTONES</span><p>Only confirmed totals are shown.</p></div>
      <div className="stats-grid">{portfolioStatistics.map((statistic, index) => {
        const Icon = icons[index];
        return <Reveal key={statistic.id} delay={index * 45}><article className="stat-card"><Icon size={18} aria-hidden="true" /><AnimatedStat value={statistic.value} /><h3>{statistic.label}</h3><p>{statistic.description}</p></article></Reveal>;
      })}</div>
    </div>
  );
}

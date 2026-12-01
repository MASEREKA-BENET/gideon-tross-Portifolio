export type SkillItem = { name: string; level: number; pending?: boolean };
export type SkillGroup = { number: string; title: string; skills: SkillItem[] };

// Values are temporary placeholders, not verified proficiency ratings.
export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Web Development",
    skills: [
      { name: "HTML", level: 70, pending: true },
      { name: "CSS", level: 70, pending: true },
      { name: "JavaScript", level: 65, pending: true },
      { name: "PHP", level: 55, pending: true },
      { name: "Node.js", level: 55, pending: true },
    ],
  },
  {
    number: "02",
    title: "Programming & Databases",
    skills: [
      { name: "Python", level: 60, pending: true },
      { name: "SQLite", level: 60, pending: true },
      { name: "MySQL", level: 60, pending: true },
    ],
  },
  {
    number: "03",
    title: "Data & Productivity",
    skills: [
      { name: "Microsoft Excel", level: 70, pending: true },
      { name: "Dashboard Development", level: 60, pending: true },
      { name: "Data Visualization", level: 60, pending: true },
    ],
  },
  {
    number: "04",
    title: "Professional Skills",
    skills: [
      { name: "Problem Solving", level: 70, pending: true },
      { name: "Teamwork", level: 75, pending: true },
      { name: "Communication", level: 65, pending: true },
      { name: "Research", level: 65, pending: true },
      { name: "Analytical Thinking", level: 65, pending: true },
      { name: "Continuous Learning", level: 80, pending: true },
    ],
  },
];

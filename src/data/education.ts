export type EducationEntry = {
  id: string;
  qualification: string;
  institution?: string;
  period?: string;
  details?: string;
};

// Add institution, dates, and further entries only when confirmed.
export const educationEntries: EducationEntry[] = [
  {
    id: "computer-science-with-education",
    qualification: "Bachelor of Science in Computer Science with Education.",
  },
];

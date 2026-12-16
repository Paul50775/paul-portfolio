export type EducationEntry = {
  institution: string;
  credential: string;
  period: string;
  description: string;
};

export const education: EducationEntry[] = [
  {
    institution: "Codetrain Africa",
    credential: "Software Development Training",
    period: "Completed 2026",
    description:
      "Intensive hands-on training covering modern web development: frontend and backend fundamentals, databases, version control, and building complete applications from the ground up.",
  },
  // Add further education or certifications here as they're completed.
];

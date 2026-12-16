export type Skill = {
  name: string;
  icon: string;
  color: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: Skill[];
};

// Icons are loaded from Simple Icons (https://simpleicons.org) via the public CDN.
// Edit this file to update Paul's actual stack once confirmed.
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: "html5", color: "E34F26" },
      { name: "CSS3", icon: "css3", color: "1572B6" },
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "9CA3AF" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "38BDF8" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
      { name: "Express", icon: "express", color: "9CA3AF" },
      { name: "REST APIs", icon: "swagger", color: "85EA2D" },
      { name: "PHP", icon: "php", color: "777BB4" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "TypeScript", icon: "typescript", color: "3178C6" },
      { name: "Python", icon: "python", color: "3776AB" },
      { name: "Java", icon: "openjdk", color: "007396" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql", color: "4479A1" },
      { name: "MongoDB", icon: "mongodb", color: "47A248" },
      { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
      { name: "Firebase", icon: "firebase", color: "FFCA28" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    skills: [
      { name: "Git", icon: "git", color: "F05032" },
      { name: "GitHub", icon: "github", color: "9CA3AF" },
      { name: "VS Code", icon: "visualstudiocode", color: "4F8CFF" },
      { name: "Figma", icon: "figma", color: "F24E1E" },
      { name: "Postman", icon: "postman", color: "FF6C37" },
      { name: "Vercel", icon: "vercel", color: "9CA3AF" },
    ],
  },
];

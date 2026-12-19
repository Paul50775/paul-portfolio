export const personal = {
  name: "Paul",
  fullName: "Paul Nana Owusu",
  role: "Software Developer",
  location: "Accra, Ghana",
  availability: "Open to opportunities",
  email: "paulnanaowusu1961@gmail.com",
  heroHeadline: "Hi, I'm Paul.",
  heroSubheadline:
    "Software developer building modern, responsive, user-focused digital experiences.",
  heroDescription:
    "I'm a software developer with a passion for solving problems through technology, building useful applications, and continuously learning new things.",
  aboutParagraphs: [
    "My path into software development started with a simple curiosity about how the apps and websites I used every day actually worked. That curiosity turned into a deliberate decision to learn how to build things myself, not just use them.",
    "I recently completed an intensive software development program at Codetrain, where I spent months learning to design, build, and ship real applications. The training pushed me through the fundamentals of modern web development: writing clean code, structuring projects properly, working with databases, and collaborating the way professional teams do.",
    "Along the way I built several practical projects that forced me to think like a developer rather than just follow instructions, breaking problems down, debugging patiently, and making decisions about structure and design. That process taught me as much about problem-solving as it did about syntax.",
    "I'm now looking for an opportunity, whether a full-time role, internship, or freelance project, where I can keep growing as a developer, contribute real value to a team, and work alongside people who care about building things properly.",
  ],
  resumePath: "/resume/paul-nana-owusu-cv.pdf",
  resumeFileName: "Paul-Nana-Owusu-CV.pdf",
} as const;

export const socialLinks = {
  github: "https://github.com/paul-codes",
  linkedin: "https://www.linkedin.com/in/paul-nana-owusu-dev",
  email: `mailto:${personal.email}`,
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

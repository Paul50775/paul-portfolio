export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
};

// Sample content. These are clearly-labeled placeholder projects standing in
// for Paul's real work until he provides live links, repos, and screenshots.
export const projects: Project[] = [
  {
    slug: "taskflow",
    name: "TaskFlow",
    description:
      "A collaborative task management app with drag-and-drop boards, due dates, and real-time status updates.",
    longDescription:
      "TaskFlow lets small teams organise work into boards and columns, assign due dates, and track progress without the overhead of a heavyweight project tool. Built to practice real-time UI state, optimistic updates, and database design.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    image: "/projects/taskflow.png",
    liveUrl: "https://example.com/taskflow-demo",
    githubUrl: "https://github.com/paul-codes/taskflow",
    featured: true,
  },
  {
    slug: "marketlane",
    name: "MarketLane",
    description:
      "A storefront and checkout flow for a small e-commerce brand, with product filtering and cart persistence.",
    longDescription:
      "MarketLane is a full storefront experience: product listings, filtering by category and price, a persistent cart, and a checkout flow. Built to practice client-side state management alongside a REST backend.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "/projects/marketlane.png",
    liveUrl: "https://example.com/marketlane-demo",
    githubUrl: "https://github.com/paul-codes/marketlane",
    featured: true,
  },
  {
    slug: "pulseboard",
    name: "PulseBoard",
    description:
      "An analytics dashboard that visualises sample business metrics with interactive charts and date filters.",
    longDescription:
      "PulseBoard renders KPI cards and charts from a mock dataset, with date-range filtering and responsive layouts. Built to practice data visualisation and component composition.",
    tech: ["React", "JavaScript", "Express", "MySQL"],
    image: "/projects/pulseboard.png",
    liveUrl: "https://example.com/pulseboard-demo",
    githubUrl: "https://github.com/paul-codes/pulseboard",
    featured: true,
  },
  {
    slug: "nimbus-weather",
    name: "Nimbus Weather",
    description:
      "A weather lookup app with location search, a 5-day forecast, and saved locations.",
    longDescription:
      "Nimbus fetches live weather data for any searched city, displays a 5-day forecast, and lets users save favourite locations to local storage. Built to practice working with third-party APIs and asynchronous data.",
    tech: ["JavaScript", "React", "REST APIs", "Tailwind CSS"],
    image: "/projects/nimbus-weather.png",
    liveUrl: "https://example.com/nimbus-demo",
    githubUrl: "https://github.com/paul-codes/nimbus-weather",
    featured: false,
  },
  {
    slug: "noteworthy",
    name: "Noteworthy",
    description:
      "A minimal notes app with markdown support, tagging, and full-text search.",
    longDescription:
      "Noteworthy is a distraction-free notes app supporting markdown formatting, tag-based organisation, and instant search across all notes. Built to practice local-first data handling and editor UX.",
    tech: ["React", "TypeScript", "Firebase"],
    image: "/projects/noteworthy.png",
    liveUrl: "https://example.com/noteworthy-demo",
    githubUrl: "https://github.com/paul-codes/noteworthy",
    featured: false,
  },
  {
    slug: "fitlog",
    name: "FitLog",
    description:
      "A workout tracker for logging exercises, sets, and reps, with simple progress charts over time.",
    longDescription:
      "FitLog lets users log workouts and see progress charts for weight and reps over time. Built to practice form handling, data persistence, and chart rendering.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    image: "/projects/fitlog.png",
    liveUrl: null,
    githubUrl: "https://github.com/paul-codes/fitlog",
    featured: false,
  },
];

export const allTechTags = Array.from(
  new Set(projects.flatMap((project) => project.tech)),
).sort();

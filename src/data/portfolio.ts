export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: "palette" | "files" | "orbit" | "news";
};

export const projects: Project[] = [
  {
    title: "Chitravan",
    description:
      "A modern Indian art and artist platform for showcasing artists, artworks, and cultural creativity online, with artist onboarding, public profiles, admin approval, and a community-first experience.",
    tags: [
      "Next.js",
      "Supabase",
      "Art Platform",
      "Admin Approval",
      "Product Design",
    ],
    icon: "palette",
  },
  {
    title: "FilePilot",
    description:
      "A beginner-friendly Python CLI for organizing messy folders safely. It scans and previews changes, categorizes files, renames them cleanly, and keeps JSON history so the latest operation can be undone.",
    tags: ["Python", "CLI", "Automation", "File Management", "Developer Tool"],
    icon: "files",
  },
  {
    title: "Astroboat",
    description:
      "An astronomy platform for space updates, moon snapshots, astronomy events, and beginner-friendly space information - designed to make astronomy feel simple, visual, and accessible.",
    tags: ["Next.js", "Astronomy", "APIs", "Product UI", "Vercel"],
    icon: "orbit",
  },
  {
    title: "MyDailyIntel",
    description:
      "An AI-powered personalized news digest using Python, FastAPI, SQLite, RSS and news sources, ranking, summarization, and email delivery.",
    tags: ["Python", "FastAPI", "AI", "Automation", "News Digest"],
    icon: "news",
  },
];

export const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    items: ["FastAPI", "Node.js", "Supabase"],
  },
  {
    number: "03",
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript"],
  },
  {
    number: "04",
    title: "Tools",
    items: ["GitHub", "Vercel", "Render", "Google Cloud", "Codex"],
  },
  {
    number: "05",
    title: "Interests",
    items: [
      "AI",
      "Product Building",
      "Astronomy Tech",
      "Automation",
      "Dashboards",
      "Developer Tools",
    ],
  },
];

export const journey = [
  {
    stage: "Starting point",
    title: "Learning how ideas become clear stories",
    description:
      "A content writing internship gave me early experience communicating ideas clearly, understanding audiences, and doing focused work inside a real team environment.",
  },
  {
    stage: "Building",
    title: "Turning an interest in space into Astroboat",
    description:
      "I started building Astroboat to make astronomy updates and information more visual, approachable, and useful for beginners.",
  },
  {
    stage: "Exploring",
    title: "Using AI and modern web tools on real projects",
    description:
      "From FastAPI systems and automation scripts to Next.js products, I am learning by building complete projects instead of stopping at tutorials.",
  },
  {
    stage: "Next chapter",
    title: "Going deeper into CS, AI, and product development",
    description:
      "I am transitioning strongly toward computer science and AI, with a growing focus on engineering fundamentals, thoughtful product design, and ambitious practical software.",
  },
];

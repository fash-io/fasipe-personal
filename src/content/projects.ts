export type Project = {
  slug: string;
  name: string;
  description: string;
  kind: "Personal project" | "Contribution";
  role: string;
  detail: string;
  sections: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "graphic",
    name: "GRAPHIC#",
    description: "Community-submitted artwork on independent graphic tees.",
    kind: "Personal project",
    role: "Project and product direction",
    detail:
      "A graphic tee project with a simple starting point: make room for artwork and ideas from a community.",
    sections: [
      {
        title: "The idea",
        body: "GRAPHIC# brings community-submitted artwork into an independent graphic tee project. Its identity is rooted in the work people make and share.",
      },
      {
        title: "A work in progress",
        body: "This is an early description of the project. More about its design, process, and current status will be added as those details take shape.",
      },
    ],
  },
  {
    slug: "offscript",
    name: "OFFSCRIPT",
    description: "A place to talk about the movies and shows on your mind.",
    kind: "Personal project",
    role: "Product and engineering",
    detail:
      "A place for people to talk about the movies and shows they can't stop thinking about.",
    sections: [
      {
        title: "The idea",
        body: "OFFSCRIPT is centered on entertainment, opinions, and discovery: a social space for the conversations that continue after the credits.",
      },
      {
        title: "A work in progress",
        body: "The product is described here at a high level for now. Implementation details and availability will be added when there is more to share.",
      },
    ],
  },
  {
    slug: "desk",
    name: "Desk",
    description: "A workspace for thoughts, tasks, and projects.",
    kind: "Personal project",
    role: "Product and engineering",
    detail:
      "A workspace for getting thoughts, tasks, and projects in order.",
    sections: [
      {
        title: "The idea",
        body: "Desk is an exploration of a calmer workspace for bringing everyday work and loose ideas together.",
      },
      {
        title: "A work in progress",
        body: "More about the product decisions, technical approach, and current status will follow as the project develops.",
      },
    ],
  },
  {
    slug: "atelier",
    name: "Atelier",
    description: "Helping build a platform for people who make things.",
    kind: "Contribution",
    role: "Design and engineering contribution",
    detail:
      "Helping build a creative platform for people who make things.",
    sections: [
      {
        title: "The project",
        body: "Atelier is a creative platform. My contribution has been to its design and engineering, alongside the people building it.",
      },
      {
        title: "My contribution",
        body: "This page intentionally keeps the description broad until there are specific, verified details to share about the work and the platform.",
      },
    ],
  },
  {
    slug: "elitesglobe",
    name: "ElitesGlobe",
    description: "A learning and mentorship platform connecting learners and experts.",
    kind: "Contribution",
    role: "Backend engineering",
    detail:
      "Building the backend of a platform connecting learners and experts.",
    sections: [
      {
        title: "The project",
        body: "ElitesGlobe is a learning and mentorship platform intended to connect learners with experts.",
      },
      {
        title: "My contribution",
        body: "My work on the project is in backend engineering. Further implementation details will be added when they can be described accurately.",
      },
    ],
  },
];

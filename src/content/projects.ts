import { links } from "./links";

export type ProjectMediaItem =
  | { src: string; alt: string; caption: string }
  | {
    label:
    | "SCREENSHOT TO INSERT"
    | "BRAND ASSET"
    | "ILLUSTRATIVE DATA — NOT LIVE"
    | "REFERENCE IMAGE — INSPIRATION ONLY";
    caption: string;
  };

export type ProjectBlock =
  | { type: "prose"; title: string; paragraphs: string[] }
  | { type: "list"; title: string; intro?: string; items: string[] }
  | { type: "callout"; label: string; text: string }
  | { type: "media"; layout: "wide" | "pair"; items: ProjectMediaItem[] };

export type Project = {
  slug: string;
  name: string;
  description: string;
  kind: "Personal project" | "Collaborative contribution";
  role: string;
  status: string;
  featured: boolean;
  headline: string;
  introduction: string;
  blocks: ProjectBlock[];
  externalLink?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "graphic",
    name: "GRAPHIC#",
    description: "Independent streetwear with room for community-made artwork.",
    kind: "Personal project",
    role: "Concept and product direction",
    status: "Concept in progress",
    featured: true,
    headline: "More than a graphic tee.",
    introduction:
      "A streetwear concept creating space for independent artwork and the people behind it.",
    blocks: [
      {
        type: "prose",
        title: "An idea for a different kind of tee project",
        paragraphs: [
          "GRAPHIC# starts with graphic tees, but the idea is bigger than an online store. It is a concept for bringing independent artwork and streetwear together, with room for both community submissions and designs made by the brand.",
          "The visual direction is playful and graphic, with an oversized unisex fit, heavier fabric and an ambition to keep pricing accessible. The identity is still taking shape.",
        ],
      },
      {
        type: "media",
        layout: "wide",
        items: [
          {
            src: "/images/projects/graphic/graphic-campaign.webp",
            alt: "Model wearing a graphic T-shirt against a red studio backdrop.",
            caption: "Campaign image from the GRAPHIC# visual direction.",
          },
        ],
      },
      {
        type: "list",
        title: "The submission idea",
        intro:
          "The proposed concept gives artists a way to send work for consideration. Selected designs could move towards production.",
        items: [
          "Submit artwork and choose front or back placement.",
          "Choose a shirt colour and size.",
          "The brand reviews submissions and prepares mockups for selected designs.",
          "Selected artwork may be produced as a tee.",
        ],
      },
      {
        type: "media",
        layout: "pair",
        items: [
          {
            src: "/images/projects/graphic/graphic-print-wall.webp",
            alt: "A collage of colorful graphic artwork.",
            caption: "Artwork collage from the GRAPHIC# project assets.",
          },
          {
            src: "/images/projects/graphic/flower-with-teeth.webp",
            alt: "Black T-shirt with a yellow flower illustration, photographed against a blue background.",
            caption: "T-shirt mockup featuring the flower-with-teeth graphic.",
          },
        ],
      },
      {
        type: "callout",
        label: "Still a concept",
        text:
          "The submission and production process is not presented as a live marketplace. A proposed creator reward includes a free shirt and a share of sales; the percentage and arrangement are not finalised.",
      },
      {
        type: "prose",
        title: "Where it is now",
        paragraphs: [
          "GRAPHIC# is a work in progress. The next step is to settle the identity and shape the concept into something people can understand without losing its room for experimentation.",
        ],
      },
    ],
  },
  {
    slug: "offscript",
    name: "OFFSCRIPT",
    description: "A place to find something to watch and someone to talk about it with.",
    kind: "Personal project",
    role: "Product design and frontend development",
    status: "In progress",
    featured: true,
    headline: "There’s more to entertainment than watching.",
    introduction:
      "Find something to watch. Find something to talk about. OFFSCRIPT explores discovery, conversation and the people behind what we watch.",
    blocks: [
      {
        type: "callout",
        label: "Product design and frontend development in progress",
        text:
          "The current prototype uses fictional local fixture content. It is not launched; backend persistence, feed ranking and taste-matching systems are not complete.",
      },
      {
        type: "prose",
        title: "Discovery is only half of it",
        paragraphs: [
          "OFFSCRIPT is built around the idea that entertainment discovery and conversation belong in the same experience. Films and series give a conversation context; people make the experience social.",
          "That makes it different from a catalogue or a place focused only on ratings. The product should help someone find what to watch, then make it natural to find what other people are saying about it.",
        ],
      },
      {
        type: "media",
        layout: "wide",
        items: [
          {
            src: "/images/projects/offscript/landing.webp",
            alt: "OFFSCRIPT public landing hero with a collage of film posters and the headline What are you watching?",
            caption: "Public landing page, captured from the local prototype.",
          },
        ],
      },
      {
        type: "prose",
        title: "Two ways into the product",
        paragraphs: [
          "The public landing experience begins with films, series and entertainment discovery. A conversation section lets visitors encounter the social side of OFFSCRIPT directly, followed by another film-focused section.",
          "After signing in, the emphasis shifts: conversations become the centre of the experience, while films and series still provide context. The For You feed is intended to balance recency, relevance, variety and engagement; a separate Following feed focuses on accounts a member follows.",
        ],
      },
      {
        type: "media",
        layout: "pair",
        items: [
          {
            src: "/images/projects/offscript/conversations.webp",
            alt: "OFFSCRIPT conversation section showing a chronological list of film discussions.",
            caption: "Public conversation section with fictional local examples.",
          },
          {
            src: "/images/projects/offscript/for-you.webp",
            alt: "Signed-in OFFSCRIPT For You feed with an editorial pick and conversation list.",
            caption: "For You feed shown with fictional local fixture content.",
          },
        ],
      },
      {
        type: "prose",
        title: "Explore for inspiration, search for a title",
        paragraphs: [
          "Explore is for browsing and finding something unexpected. It is planned around a featured spotlight and editorial groupings such as Trending, Moods, Collections, Conversations and People. Search has a narrower job: helping someone look up a particular thing.",
        ],
      },
      {
        type: "media",
        layout: "pair",
        items: [
          {
            src: "/images/projects/offscript/explore.webp",
            alt: "OFFSCRIPT Explore screen with a featured editorial and browsing categories.",
            caption: "Explore screen from the local prototype.",
          },
          {
            src: "/images/projects/offscript/title-detail.webp",
            alt: "OFFSCRIPT title detail page for the film Nosferatu.",
            caption: "Title detail screen from the local prototype.",
          },
        ],
      },
      {
        type: "prose",
        title: "One conversation, in order",
        paragraphs: [
          "A conversation can relate to a film, series, season, episode, person, entertainment category, or nothing in particular. Replies stay together in one chronological thread. A reply can point to the message it responds to, and members can mention one another; the model is not a nested tree of threads.",
        ],
      },
      {
        type: "media",
        layout: "wide",
        items: [
          {
            src: "/images/projects/offscript/conversation-detail.webp",
            alt: "OFFSCRIPT conversation detail showing a chronological discussion about The Kid.",
            caption: "Conversation detail screen; discussion content is fictional local fixture data.",
          },
        ],
      },
      {
        type: "prose",
        title: "Taste is more than watch history",
        paragraphs: [
          "The product explores showing both overall community sentiment and the sentiment of people with similar tastes. Similarity is intended to reflect broader entertainment preferences, not just identical watch histories.",
          "This is product direction, not a completed recommendation or machine-learning system. No sample figures here represent live product data.",
        ],
      },
      {
        type: "media",
        layout: "pair",
        items: [
          {
            label: "ILLUSTRATIVE DATA — NOT LIVE",
            caption: "Community and similar-taste sentiment concept; figures, if added, must remain illustrative.",
          },
          {
            src: "/images/projects/offscript/brand-lockup.webp",
            alt: "OFFSCRIPT wordmark in the local prototype's site header.",
            caption: "OFFSCRIPT wordmark, captured from the local prototype.",
          },
        ],
      },
    ],
  },
  {
    slug: "desk",
    name: "Desk",
    description: "A workspace bringing shared team work and personal organisation together.",
    kind: "Personal project",
    role: "Product and engineering",
    status: "In progress",
    featured: true,
    headline: "A little more order to the work.",
    introduction:
      "A workspace exploring how shared team information and personal organisation can live together.",
    blocks: [
      {
        type: "prose",
        title: "Work gets scattered",
        paragraphs: [
          "Tasks, useful links, notes and half-formed ideas often end up in different places. Desk is an evolving product and engineering effort to bring some of that work into one workspace.",
        ],
      },
      {
        type: "media",
        layout: "wide",
        items: [
          {
            src: "/images/projects/desk/desk-overview.webp",
            alt: "Desk Today dashboard showing workspace navigation, tasks awaiting review, overdue work and upcoming tasks.",
            caption:
              "Today dashboard captured from Desk's local demo mode. The people and records shown are fictional example data.",
          },
        ],
      },
      {
        type: "prose",
        title: "Shared space, personal space",
        paragraphs: [
          "The product is intended to bring shared company or team boards together with private personal boards. Shared work can include tasks, links and notes; personal boards offer a separate place to organise individual work.",
          "Keeping the boundary between team information and private organisation clear is central to the idea.",
        ],
      },
      {
        type: "prose",
        title: "Still taking shape",
        paragraphs: [
          "Desk is an ongoing exploration, not a claim of a finished feature set. Its structure and interface decisions will continue to be refined as the product develops. I’ll add specific engineering details when they can be described and verified.",
        ],
      },
    ],
  },
  {
    slug: "atelier",
    name: "Atelier",
    description: "A collaborative creative platform for people who make things.",
    kind: "Collaborative contribution",
    role: "Frontend redesign, product interface and backend engineering",
    status: "Collaborative project",
    featured: false,
    headline: "A creative platform, built with a team.",
    introduction:
      "Atelier is a platform for people who make things. My work is a contribution within an existing collaborative project.",
    externalLink: links.atelier
      ? { label: "View my Atelier profile", href: links.atelier }
      : undefined,
    blocks: [
      {
        type: "prose",
        title: "A shared project",
        paragraphs: [
          "Atelier is a creative platform developed collaboratively. I have contributed to frontend redesign and product-interface work, as well as backend engineering. The project is the work of a team; I’m not presenting the whole product as my own.",
        ],
      },
      {
        type: "media",
        layout: "wide",
        items: [
          {
            src: "/images/projects/atelier/atelier-overview.webp",
            alt: "Atelier public homepage with its creative-work introduction and an interior-design hero image.",
            caption:
              "Public homepage captured from the local preview. Its hero uses the app's bundled fallback image, not a published community project.",
          },
        ],
      },
      {
        type: "list",
        title: "Implementation context",
        intro:
          "The known project stack spans the frontend and backend. This is context for my contribution, not a claim of sole authorship.",
        items: [
          "Frontend: React, Vite, TanStack Router and React Query.",
          "Backend: NestJS, Prisma and PostgreSQL on Neon.",
          "Supporting services and realtime: Redis, Socket.IO and ImageKit.",
        ],
      },
      {
        type: "callout",
        label: "Evolving product",
        text:
          "Some product elements, including payment behaviour, have been simulated during development. This page does not claim that a complete subscription or payment marketplace is operational.",
      },
      {
        type: "prose",
        title: "My part in it",
        paragraphs: [
          "My contribution has included frontend redesign and interface work alongside backend engineering. As the work continues, I’ll add specific decisions and examples that make the boundary between my work and the wider team’s work clear.",
        ],
      },
    ],
  },
  {
    slug: "elitesglobe",
    name: "ElitesGlobe",
    description: "A learning and mentorship platform connecting learners and experts.",
    kind: "Collaborative contribution",
    role: "Backend engineering",
    status: "Backend contribution",
    featured: false,
    headline: "Connecting learners and experts.",
    introduction:
      "ElitesGlobe is a learning and mentorship platform. My contribution is in backend engineering, as part of a wider project.",
    blocks: [
      {
        type: "prose",
        title: "Backend work in a wider platform",
        paragraphs: [
          "My contribution is backend engineering on a learning and mentorship platform. The project context includes a NestJS REST API, Prisma and PostgreSQL.",
          "The backend areas relevant to the platform include authentication and role-based access, as well as booking, payment and dispute-related workflows. Together, these describe the scope around my contribution—not a claim that I built the whole platform or independently delivered each workflow.",
        ],
      },
      // {
      //   type: "media",
      //   layout: "wide",
      //   items: [
      //     {
      //       label: "SCREENSHOT TO INSERT",
      //       caption: "Add a real API or product view when there is approved evidence to share.",
      //     },
      //   ],
      // },
      {
        type: "callout",
        label: "Contribution, not sole ownership",
        text:
          "ElitesGlobe is a wider team project. The details here are limited to the platform context and my backend engineering contribution.",
      },
    ],
  },
];

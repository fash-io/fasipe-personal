# Fasipe — Personal Website

## Website direction & design specification

**Version 1.0 · December 2026**

### 1. The idea

A personal website that happens to be useful professionally.

It should introduce Fasipe as a person, show what he makes, provide a little insight into what interests him, and make it easy for people to get in touch.

This is not a conventional developer portfolio, agency website, personal blog or résumé.

The central idea:

**A person with a lot of interests, a lot of ideas, and a desire to become capable enough to bring those ideas to life.**

The website should feel like a genuine reflection of its owner. It should be allowed to evolve as his interests, work and life change.

### 2. Brand personality and voice

The writing should feel:

- Conversational, not corporate.
- Curious, not pretentious.
- Thoughtful, without trying to sound profound.
- Playful when appropriate.
- Quietly confident, without overselling.

Write like an intelligent, curious person having a conversation.

Avoid:

- Generic professional introductions.
- Corporate buzzwords.
- Forced humour or philosophical statements.
- Excessive self-promotion.
- Pretending to have everything figured out.

Technical explanations should remain precise and credible.

### 3. Visual identity

**Overall direction:** Minimal, modern, restrained, with subtle personality.

Design influences:

- Minimalism.
- Swiss design.
- Brutalist design.

These are influences, not strict templates.

**Colour palette**

Dark theme:

- Background: `#0D0D0C`
- Primary text: `#F1EEE8`
- Secondary text: `#9B9891`
- Borders: `#33322F`

Light theme:

- Background: `#F4F2ED`
- Primary text: `#181817`
- Secondary text: `#77736D`
- Borders: `#D8D5CC`

Dark mode is the visual default, but first visits should respect the operating system preference. Manual theme selection should persist across visits.

**Typography**

- DM Sans: body and interface typeface.
- Instrument Serif: display headings and project names.

Keep serif usage restrained.

**Layout**

- Left-aligned content.
- Generous but controlled whitespace.
- Main content width around 900–1,000px.
- Narrower reading width for About and Notes.
- No unnecessary full-screen sections or forced scrolling.

**Branding**

- No logo, monogram or elaborate wordmark.
- No permanent graphic identity in the navigation.
- Use typography, layout and content to establish identity.

### 4. Navigation

Main navigation:

- Home
- About
- Notes
- Links

The homepage is the work index. Keep project details at `/work/:slug`; do not add a separate Work index route.

The navigation should be in normal document flow, not sticky. It should scroll away naturally.

A small sun/moon theme toggle should be included.

On mobile, keep the navigation links and theme toggle visible and accessible.

### 5. Homepage `/`

The homepage should introduce the person, show his work quickly and provide a glimpse into his current interests.

**Introduction**

Use this copy:

> Hi, I'm Fasipe.
>
> I make things for the internet, and I'm curious about a lot of things beyond it.

Keep the introduction relatively small. Avoid an oversized hero or elaborate animation.

**Things I've made**

A compact editorial project list immediately after the introduction.

Each project should have:

- Project name.
- Short, approachable description.
- Subtle arrow.
- Entire row clickable.

Initial projects:

- GRAPHIC# — A graphic tee project built around art, ideas and community.
- OFFSCRIPT — A place for people to talk about the movies and shows they can't stop thinking about.
- Desk — A workspace for getting thoughts, tasks and projects in order.
- Atelier — Helping build a creative platform for people who make things.
- ElitesGlobe — Building the backend of a platform connecting learners and experts.

Descriptions should explain what each project is, not simply list technical responsibilities.

**Lately**

A small snapshot of current interests:

- Building
- Listening
- Reading

These should be editable through simple content files, not hardcoded into complex components.

An optional last-updated date can be displayed.

**Availability**

Use:

> Available for freelance projects and collaborations.

Place an email link underneath.

Keep it visible without making it feel like an advertisement.

**Footer**

Include:

- Fasipe Akinola and copyright year.
- GitHub.
- LinkedIn.
- Spotify.
- Email.
- Back-to-top link.

The phrase "Made with curiosity." is worth keeping, but its placement is undecided.

### 6. About `/about`

The About page should feel like getting to know someone, not reading a professional biography.

Suggested narrative:

1. Who I am.
2. How I got here.
3. Things that interest me.
4. Things I'm figuring out.

Potential material:

- The journey from wanting to become a footballer, astronaut or pilot to discovering software.
- Discovering web development outside the university curriculum.
- Aptech and independent learning.
- Interest in databases, systems, networking, AI and how technology works underneath the surface.
- Learning Photoshop and developing an eye for design.
- Football, basketball, Formula 1, music, films, manga, books and other interests.
- Curiosity about mathematics, robotics, art and other disciplines.
- Ambitions around independence, creativity and being capable of turning ideas into real things.

The page should not become an exhaustive list of hobbies.

Use visual interruptions only where they add something meaningful. A genuine personal photograph can be added later; it is not a launch requirement.

The page should preserve the feeling of someone still exploring and figuring things out.

### 7. Homepage projects and individual pages

The homepage is the selected-work index. Each project opens its own detail page at `/work/:slug`.

Each homepage entry should include:

- Project name and concise description.
- A subtle indication that the entire entry is clickable.

Do not show numbered labels or an All work link on the homepage. Preserve project data and individual detail pages.

### 8. Individual project pages

Each project should tell its own story rather than follow a rigid template.

Potential content:

- What the project is.
- Why it exists.
- Product identity and philosophy.
- Design decisions.
- Frontend engineering.
- Backend engineering.
- Architecture and trade-offs.
- Interesting technical challenges.
- Mistakes and lessons.
- Personal contributions and collaborators.
- Current status and live link, where available.
- Soundtrack or music associated with the project, where appropriate.

Not every project needs every section.

Personal projects should communicate their product identity and creative direction.

Collaborative projects must clearly distinguish Fasipe's contributions from the work of others.

Keep project navigation quiet and immersive. Include a subtle return-to-work link and optional previous/next project links.

### 9. Notes `/notes`

A small public personal journal.

It can contain:

- Short observations.
- Longer reflections.
- Things learned.
- Experiences.
- Music, books and films.
- Random ideas worth keeping.

Structure:

- Chronological list, newest first.
- Title.
- Publication date.
- Optional category.

Individual pages for longer entries.

No publishing schedule, comments, likes, views or analytics.

Images are excluded from the first version.

**Content management:** Markdown files committed to the repository. Adding a note should require creating a file, committing and pushing.

### 10. Links `/links`

A custom personal directory, not a Linktree clone.

Introduction:

> Other places where you can find me.

Include:

- GitHub.
- LinkedIn.
- Spotify.
- Email.
- Atelier.
- Current projects and relevant collaborations.

Use descriptions where useful.

Keep it minimal and independently shareable.

Favourite books, playlists and recommendations can live in Notes or Lately rather than expanding this page.

### 11. Interactions and motion

Use restrained interactions:

- Project arrows reveal on hover.
- Links have subtle opacity or colour changes.
- Short transitions.
- Theme changes transition smoothly.
- Respect reduced-motion preferences.

Avoid:

- Custom cursors.
- Elaborate loaders.
- Scroll hijacking.
- Heavy GSAP animations.
- Unnecessary animated backgrounds.
- Excessive hover effects.

### 12. Technical direction

Build with:

- React.
- Vite.
- TypeScript.
- Static content.
- Markdown for Notes.
- Simple local data files for projects and Lately.

Deployment:

- GitHub repository.
- Vercel.
- Existing domain: `akinolas.vercel.app`.

No backend, database, authentication, CMS or admin dashboard.

The implementation should be easy to maintain without requiring complex code changes for ordinary content updates.

### 13. Initial implementation priorities

1. Build the homepage.
2. Establish the visual system and responsive behaviour.
3. Build About, Notes and Links; keep project discovery on the homepage.
4. Build individual project page layouts.
5. Add real project information and available screenshots.
6. Test mobile, accessibility, theme persistence and performance.
7. Deploy to Vercel.

Keep the first release focused. Don't let the portfolio itself become another enormous unfinished project.

### 14. What success looks like

Someone visiting the website should be able to:

- Understand who Fasipe is.
- Discover what he builds.
- Recognise that he has real software engineering capabilities.
- Find something interesting about him beyond software.
- Contact him about a project or collaboration.

Most importantly, the website should still feel relevant when revisited a year later, even if his interests, projects and ambitions have changed.

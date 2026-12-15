# Fasipe Akinola — Personal Website

## 1. The idea

Build a personal website that happens to be useful professionally.

This is not a conventional developer portfolio, agency website, résumé, or personal brand landing page. It should feel like an actual person's corner of the internet: their work, interests, ideas, current curiosities, and the things they're trying to do.

The website should give visitors a sense of who Fasipe is, not just what technologies he uses.

It should also serve a practical purpose: make it easy for potential clients, collaborators, and employers to understand his work and contact him.

**Central principle: Personal first. Professional credibility naturally follows.**

## 2. Visual direction

### Overall aesthetic

- Minimal, restrained, and slightly brutalist.
- Influenced by Swiss design principles: strong typography, deliberate alignment, clear hierarchy, generous whitespace.
- Modern rather than overly editorial or fashionable.
- Content and layout should provide personality instead of decorative effects.
- Avoid making the site look like a generic developer template.

### Colour palette

Dark theme:

- Background: `#080808`
- Primary text: `#F2F0EB`
- Secondary text: `#888888`
- Subtle borders: dark grey, used sparingly.

Light theme:

- Background: warm off-white, approximately `#F2F0EB`.
- Primary text: near-black.
- Secondary text: muted grey.
- Borders: subtle warm grey.

No gradients, unnecessary accent colours, or decorative colour blocks.

### Typography

- Primary: General Sans.
- Secondary: Instrument Serif, used sparingly for occasional emphasis, quotes, or personal details.
- Strong but controlled typographic hierarchy.
- Body text should be comfortable to read.
- Avoid oversized typography everywhere.

### Identity

No logo, monogram, elaborate wordmark, or permanent brand mark.

The website should rely on typography, layout, and content for its identity. The name can appear naturally in the homepage introduction and footer, but it does not need to occupy the navigation as a logo.

## 3. Navigation and theme behaviour

### Main navigation

Use simple text links:

- About
- Work
- Notes
- Links

Include a small sun/moon theme toggle.

No logo and no unnecessary Home navigation item. Visitors can return home through the site's footer or an appropriate back link.

### Navigation behaviour

- Navigation is part of the normal document flow.
- It is not sticky or fixed.
- It scrolls away naturally as visitors move down the page.
- Keep it understated and visually secondary to the page content.
- On mobile, use a simple, accessible menu that opens and closes without elaborate animation.

### Dark and light themes

- Dark mode is the default visual direction.
- On a visitor's first visit, respect their operating-system theme preference.
- Provide a manual sun/moon toggle.
- Remember the visitor's chosen theme on subsequent visits.
- Use short, restrained colour transitions.
- Ensure both themes are fully designed, not just an inverted colour palette.

## 4. Site structure

Main routes:

- Home `/`
- About `/about`
- Work `/work`
- Notes `/notes`
- Links `/links`

### Home — `/`

The homepage should introduce the person, surface selected work quickly, and give visitors a glimpse of what's currently happening.

Opening copy:

> Hi, I'm Fasipe.
>
> I make things for the internet, and I'm curious about a lot of things beyond it.

Keep the introduction short. Don't follow it with a large skills section or an extended professional biography.

#### Selected work

Place this immediately after the introduction.

Use a compact editorial list rather than large project cards. Each entry should contain:

- Project name.
- One-line description.
- Subtle arrow or indication that the row is clickable.

Initial projects:

- **GRAPHIC#** — An independent graphic tee project built around community-submitted artwork.
- **OFFSCRIPT** — A social platform for entertainment, opinions, and discovery.
- **Desk** — A workspace for organising work and ideas.
- **Atelier** — Contributions to the design and engineering of a creative platform.
- **ElitesGlobe** — Backend engineering for a learning and mentorship platform.

Each project should open its own page under `/work`.

Make the work accessible within seconds of arriving on the homepage. Do not bury it beneath a long introduction.

#### Lately

A small section showing what is currently happening.

Possible entries:

- Building
- Listening
- Reading

Keep it understated, like a small personal update rather than a dashboard.

This section should be easy to update through local content files. It may include a small "Updated December 2026" label.

#### Availability and contact

Include:

"Available for freelance projects and collaborations."

Make the contact link or email easy to find. Do not use a contact form.

### About — `/about`

This page should feel like getting to know a person, not reading a résumé.

Cover:

- Who Fasipe is.
- His route into software engineering.
- His interests outside programming.
- His curiosity about mathematics, AI, robotics, and how technology connects to the physical world.
- His interest in learning more about arts and other disciplines.
- His ambitions and the fact that he is still figuring some things out.

Do not force a polished life story or pretend everything is already figured out.

Interests that may appear naturally:

- Books, including _To Kill a Mockingbird_, *Everything Is F*cked\*, and Agatha Christie.
- Marvel.
- FC Barcelona.
- Asake and J. Cole.
- Minimalist, brutalist, and Swiss design.

A photograph would be welcome eventually, but don't make one a requirement for launch. Do not use stock portraits or invent a substitute. The page should look complete without a photo.

### Work — `/work`

A dedicated index of selected projects.

Use the same compact visual language as the homepage, with slightly more room for descriptions.

Each project should have an individual page.

#### Individual project pages

These pages should feel like individual stories, not generic portfolio case studies.

The reader should be able to focus on the project without persistent navigation or unrelated interface elements competing for attention.

Suggested content flow, adapted to each project:

1. Project name and concise introduction.
2. A strong visual or opening statement.
3. The problem, idea, or motivation.
4. Product philosophy and design decisions.
5. Engineering, architecture, and implementation.
6. Interesting technical decisions, challenges, trade-offs, and lessons.
7. Personal contribution and collaborators.
8. Current status, relevant links, and credits.

Not every project needs every section. The content should determine the structure rather than forcing every project into the same template.

Personal projects can have a richer narrative around their identity and product direction. Collaborative projects should clearly explain Fasipe's actual contribution without claiming ownership of other people's work.

Be technically honest. Mention AI assistance where it is genuinely relevant to explaining the engineering process, not as a gimmick.

#### Project-page navigation

- No sticky navigation.
- No persistent header competing with the project content.
- A subtle `← All work` link near the beginning or end of the page.
- A quiet footer that gives visitors a way to continue exploring.
- Optional previous/next project links where they genuinely help.

The project should feel like its own experience while remaining part of the larger website.

### Notes — `/notes`

A small personal journal, not a content-marketing blog.

It can contain:

- Short thoughts.
- Personal updates.
- Things learned.
- Books and music.
- Experiences and observations.
- Ideas worth keeping.

Display notes newest first, with titles, dates, and optional categories such as Personal, Ideas, Books, Music, or Learning.

Longer notes can have individual pages.

No publishing schedule. No pressure to post regularly. No posts is better than forced posts.

**Version one should be text-only.** Do not implement image uploads, image galleries, comments, likes, views, or analytics.

### Links — `/links`

A custom personal link directory, independently accessible and easy to share.

Potential destinations:

- GitHub
- LinkedIn
- Email
- Spotify
- Atelier
- Personal projects
- Collaborations and other relevant links

It should feel like part of this website, not a generic Linktree clone.

## 5. Interactions and motion

Keep interactions minimal and intentional.

- Project rows reveal a subtle arrow on hover.
- Links have restrained opacity or colour transitions.
- Navigation indicates the current page.
- Mobile navigation opens and closes simply.
- Theme toggle has clear accessible states.
- Respect reduced-motion preferences.

Avoid:

- Custom cursors.
- Elaborate loading screens.
- Scroll hijacking.
- Excessive GSAP animations.
- Large animated hero sections.
- Unnecessary parallax.
- Animation that makes reading or navigation slower.

The site should feel responsive and considered, not static or lifeless.

## 6. Technical implementation

Build a static React website using:

- React
- Vite
- TypeScript
- CSS or a lightweight styling approach that keeps the visual system easy to maintain.
- GitHub for version control.
- Vercel for deployment.

Use a new repository, separate from the existing `portf` repository. Keep the old portfolio untouched.

### Content management

Do not build a backend, database, authentication system, CMS, or admin dashboard.

Keep content in local files.

Suggested structure:

- Project information in simple TypeScript or JSON data files.
- Notes as Markdown files under `src/content/notes/`.
- Lately information in a small editable data file.
- Shared layout and typography tokens in a central styling location.

Adding a note should be as simple as creating a Markdown file, committing, and pushing. Vercel should handle deployment.

### Architecture

Use reusable components where they make sense, but don't over-engineer the site.

Suggested components:

- `SiteHeader`
- `SiteFooter`
- `ThemeToggle`
- `ProjectList`
- `ProjectEntry`
- `Lately`
- `Availability`
- `NoteList`
- `PageLayout`

Use a simple routing solution appropriate for a small static site.

Prioritise:

- Fast loading.
- Accessibility.
- Responsive layouts.
- Semantic HTML.
- Search-engine metadata.
- Good typography.
- Maintainable content.
- Reliable theme persistence.

Avoid unnecessary dependencies.

## 7. Responsive behaviour

The site must feel intentionally designed on desktop and mobile.

Desktop:

- A centred content area with a maximum width around 900–1,000px.
- Left-aligned content.
- Generous whitespace.
- Navigation in a single restrained row.

Mobile:

- Reduced horizontal padding without making the page cramped.
- Navigation that works comfortably with touch.
- Project entries that remain easy to scan and tap.
- Typography that scales naturally.
- No horizontal overflow.
- Theme toggle remains easy to access.

## 8. Content and honesty

The site should represent the actual person and actual work.

Do not invent:

- Client testimonials.
- Project outcomes.
- User numbers.
- Professional experience.
- Product launch status.
- Collaborator endorsements.

Clearly distinguish personal projects from collaborative contributions.

The site should be credible without exaggerating.

## 9. Initial implementation order

Build in this order:

1. Establish the project structure, typography, colours, spacing, and theme system.
2. Design and implement the homepage.
3. Implement the normal-flow navigation and footer.
4. Build the About page.
5. Build the Work index and individual project page structure.
6. Add the Notes system using Markdown.
7. Add the Links page.
8. Test responsive layouts, accessibility, theme persistence, metadata, and deployment.

Do not attempt to build every page at once.

The homepage is the first design priority. Get its visual language right before extending it across the site.

## 10. What success looks like

A visitor should be able to:

- Understand who Fasipe is within a few seconds.
- Find his work without searching through a long page.
- Understand what he contributed to a project.
- Discover some of his interests and personality.
- Find his contact information easily.

Potential clients should be able to establish what he can build and how to reach him without having to explore the entire website.

Individual project pages should reward deeper reading without feeling like conventional portfolio templates.

Most importantly, the website should still feel relevant when his interests, projects, ambitions, and circumstances change.

It is a personal website that grows alongside its owner, not a portfolio that only gets updated when a new project is finished.

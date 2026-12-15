# Personal Website — Visual Redesign & Implementation

You are working on my personal website in the existing repository: `fash-io/fasipe-personal`.

The goal is to refine the website's visual identity, particularly its **typography, font sizes, colour palette and spacing**.

This is not a complete product redesign. Preserve the existing concept, content and functionality while making the visual experience considerably more intentional.

## 1. Design reference

Reference website: https://www.tobi-oyedele.xyz/

I like the restraint of this website.

What I want to learn from it:

- Typography creates the visual hierarchy.
- Content has room to breathe.
- Text sizes feel deliberate and balanced.
- The page doesn't try to explain everything at once.
- Sections feel distinct without relying on cards, backgrounds or decorative elements.
- The overall experience feels personal rather than like a standard developer portfolio.

Do not copy its layout or identity. Use it as a reference for its visual discipline.

## 2. Overall design direction

The website should feel like a personal space belonging to someone who happens to be a software developer.

It should not look like:

- A conventional developer portfolio template.
- A SaaS landing page.
- A résumé presented as a website.
- A collection of cards and dashboard components.

I prefer restrained, editorial, minimalist design. Typography, proportion, alignment and whitespace should do most of the visual work.

Avoid adding decoration simply to make the website look different.

## 3. Typography

Typography is one of the biggest priorities.

The current combination of DM Sans and Instrument Serif should not be treated as a fixed decision. Evaluate whether it is the right pairing or whether another combination would give the website more personality.

Consider:

- A distinctive display face for headings.
- A highly readable body typeface.
- Whether serif and sans-serif should work together or whether a single family would be stronger.
- More intentional font weights.
- Letter spacing and line height.
- Responsive font sizing.

Establish a consistent typographic scale for:

- Main page headings.
- Section headings.
- Project titles.
- Body copy.
- Supporting descriptions.
- Navigation and metadata.

Do not simply increase every font size. Create hierarchy.

## 4. Colour

Reconsider the existing colour palette.

The current website uses a near-black background, warm off-white text and muted grey supporting text.

I am open to refining these colours rather than necessarily abandoning the dark aesthetic.

Establish:

- Primary background.
- Secondary surface, if needed.
- Primary text.
- Muted text.
- Border/separator colour.
- A restrained accent colour, if one genuinely improves the identity.

The palette should feel cohesive, understated and comfortable to read.

Maintain both dark and light themes. They should feel like intentional versions of the same visual identity, not simple inversions of one another.

Do not introduce multiple accent colours or use colour to decorate every section.

## 5. Spacing and layout

The current website feels too cramped and text-heavy.

I want more breathing room.

Revisit:

- Overall content width.
- Horizontal page margins.
- Header height and navigation spacing.
- Distance between the introduction and the next section.
- Vertical spacing between sections.
- Padding around project entries.
- Line spacing within paragraphs.
- Mobile spacing.

Whitespace should be intentional, not excessive.

The website should feel composed and relaxed, with a clear reading rhythm.

## 6. Homepage

The homepage should remain the main place where visitors discover my work.

Keep the existing general content and structure:

### Introduction

"Hi, I'm Fasipe."

"I make things for the internet, and I'm curious about a lot of things beyond it."

Remove the unnecessary introductory eyebrow text.

Let the introduction establish the page's identity through typography and spacing rather than a large hero section.

### Projects

Keep the selected projects on the homepage.

Present them as simple, readable entries:

- Project name.
- Short description.
- Entire entry clickable.
- Subtle separators where appropriate.

Remove the numbered labels from the homepage project list.

Descriptions should be concise. Avoid turning each project entry into a paragraph.

Remove the "All work" link.

### Lately

Keep the existing Building, Listening and Reading content.

Treat this as a small personal snapshot, not another major content section.

### Contact

Keep the existing availability message and email link.

It should feel like a natural conclusion to the homepage, not a sales-oriented CTA.

## 7. Navigation and routes

Remove the separate Work index page for now.

Changes:

- Remove Work from the main navigation.
- Remove the homepage's "All work" link.
- Remove the Work index route/page.
- Keep individual project detail pages accessible from their homepage entries.
- Preserve the existing project content and detail-page functionality.

The navigation should contain:

Home · About · Notes · Links

Do not delete project data or individual project pages.

If the existing project detail URLs use `/work/:slug`, they can remain unchanged. We are removing the index page, not unnecessarily migrating project URLs.

The structure should make it easy to reintroduce a Work index later if the number of projects grows.

## 8. Preserve existing functionality

Do not unnecessarily change:

- About page content.
- Notes functionality.
- Links page content.
- Project detail content.
- Theme switching.
- Responsive navigation.
- Existing social links.
- Email functionality.
- Existing project destinations.

Do not introduce:

- A backend.
- A database.
- Authentication.
- A CMS.
- Analytics.
- New dependencies unless genuinely necessary.

Keep the existing React, Vite and TypeScript architecture.

## 9. Mobile experience

Do not treat mobile as an afterthought.

Ensure:

- Typography scales naturally.
- Content has comfortable side margins.
- Project entries remain easy to scan and tap.
- Sections retain their breathing room.
- Navigation remains accessible.
- No horizontal overflow.

The mobile layout should feel deliberately designed, not like a compressed desktop layout.

## 10. Implementation expectations

Before making changes:

1. Inspect the existing repository and understand its structure.
2. Review the current design tokens, stylesheets and page components.
3. Identify duplicated or unnecessary styling.
4. Check the existing routing implementation before removing the Work index.

Then implement the redesign.

Centralise the new typography, colour and spacing decisions into reusable design tokens or theme variables where appropriate.

Avoid accumulating arbitrary Tailwind values throughout individual components.

Update any relevant design or implementation documentation so it reflects the new navigation and route structure.

Do not rewrite working components simply for the sake of rewriting them.

## 11. Quality check

After implementation:

- Run the production build.
- Check for TypeScript errors.
- Verify all routes.
- Verify that individual project pages still work.
- Test both themes.
- Check desktop and mobile layouts.
- Check for broken links and missing content.

## Final design principle

I want the website to have more personality without becoming visually noisy.

The current problem is that everything competes for attention because there is too much text, insufficient hierarchy and not enough breathing room.

Solve that through better typography, proportion, colour and restraint.

**Make considered design decisions. Don't ask me to choose between font names or arbitrary hex codes. Implement a coherent visual direction and let me evaluate the actual result in the browser.**

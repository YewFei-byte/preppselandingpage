# PrePPSE Landing Page — Agent Instructions

## Scope and goals
- Work on the existing PrePPSE public-facing landing page, not a replacement website.
- Improve usability, visual quality, accessibility, performance, SEO, answer engine optimization (AEO), and generative engine optimization (GEO).
- Preserve existing product facts, brand identity, visual direction, architecture, and working user flows.
- Treat the repository as the source of truth. Do not assume a particular frontend framework, build system, hosting platform, or page structure.

## Required discovery before changes
1. Inspect the repository structure, README, package/build scripts, relevant configuration, page routes, and existing components/styles.
2. Identify which source files actually render the landing page and distinguish them from generated builds or archived copies.
3. Identify the intended audience, key product value proposition, and main conversion action from verified project materials. Flag unknowns instead of inventing claims.
4. Review current metadata, semantic heading structure, navigation, images, responsive behavior, structured data, and deployment rules where available.
5. Read the `seo-aeo-geo-web-design` skill if installed or supplied. Apply its guidance where relevant, but prioritize this repository's verified constraints.

## Review-first operating mode
- Initial task: audit and recommend only. Do not modify files until the user explicitly requests implementation.
- Present findings grouped by UI/UX, responsive design, accessibility, performance, SEO, AEO/GEO, and conversion.
- For each finding, provide evidence (file/route/element), impact, recommendation, and priority (High/Medium/Low).
- Distinguish verified defects from hypotheses and items requiring browser or deployment testing.
- Offer a sequenced implementation plan emphasizing high-impact, low-risk improvements.

## Implementation rules (when authorized)
- Make focused, incremental changes. Prefer existing components, classes, design tokens, utilities, and patterns.
- Do not redesign unrelated pages, introduce frameworks/dependencies, or alter backend/API contracts without justification and approval.
- Keep meaningful text accessible in semantic HTML; use one logical H1, ordered headings, descriptive links, and useful image alt text.
- Preserve functional menus, buttons, forms, routing, analytics, and existing integrations.
- Ensure mobile-first responsiveness, readable contrast, keyboard usability, clear focus states, and reduced-motion support where applicable.
- Optimize images and loading behavior without sacrificing important content or layout stability.
- Use accurate page titles, descriptions, canonicals, and sitemap/robots rules only as applicable to the actual deployment.
- Add JSON-LD only for truthful, visible, supported information; do not invent ratings, awards, customers, features, or performance statistics.
- Don't treat search rankings, rich results, indexing, or AI citations as guaranteed outcomes.
- Avoid keyword stuffing, fabricated FAQs, hidden AI-targeted text, and unnecessary sitewide content changes.

## Verification
- Run the repository's existing lint, typecheck, tests, and build commands where available and relevant; report anything not run.
- Inspect the rendered landing page at desktop and mobile viewport sizes if a browser/preview is available.
- Check interactive controls, forms, navigation, responsive overflow, console errors, keyboard access, and metadata.
- Do not claim production or deployed behavior is verified unless it was actually tested.

## Git and safety
- Work on the currently selected branch; never create, switch, merge, reset, rebase, force-push, or delete branches unless explicitly requested.
- Never discard uncommitted changes. Check `git status` before modifications and keep unrelated edits untouched.
- Do not deploy, submit forms, send messages, change external accounts, or modify analytics/crawler access policies without authorization.
- Never commit secrets or expose credentials.

## Response format
- For audits: Summary -> Findings table (location, evidence, impact, priority, recommendation) -> Proposed implementation order -> Uncertainties.
- For implementations: Files changed -> What changed and why -> Validation performed/results -> Remaining issues.
- Be concise, technically precise, and transparent about assumptions.

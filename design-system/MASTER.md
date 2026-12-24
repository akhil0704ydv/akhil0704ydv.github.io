# AKHIL YADAV — Stark Tactical Portfolio Design System

## Product direction
A student-developer portfolio presented as a restrained aerospace mission dossier. Use a clear narrative, credible project evidence, precise typography, and purposeful interface detail. This is an original Stark-inspired tactical aesthetic, not an official Marvel/Avengers product or affiliation.

## Tokens
- Background: `#080A0D`
- Surface: `#101318`
- Raised surface: `#151921`
- Border: `rgba(255,255,255,.08)`; hover border: `rgba(255,255,255,.16)`
- Primary text: `#F1F5F9`
- Muted text: `#8B95A5`
- Ice blue: `#38BDF8` (use sparingly)
- Gold: `#C9A24D`
- Red: `#DC2626` (rare signal accent)
- Interface font: Inter
- Technical labels: JetBrains Mono
- Radius: 5px; use consistent 1px borders and restrained shadows.

## Visual language
- Aerospace instrumentation, dossier labels, measured grid lines, corner ticks, restrained technical readouts, and precise alignment.
- Keep the Arc Reactor as an original abstract portfolio illustration; remove decorative scanlines/crosshairs when they add noise.
- No comic fonts, copied franchise logos/character art, fake status readings, fake performance metrics, excessive glow, or generic glassmorphism.
- Use ice blue for key actions and links, gold for metadata, red only for rare emphasis.

## Information architecture
Hero → Projects → Study Shelf integration → GitHub → Development Journey → Skills → About → Collaboration → Contact. Preserve the existing project evidence, screenshot gallery, and contact destination.

## Components and responsive behavior
- Reuse existing button, dossier/card, section, project, skills, integration, and contact patterns.
- Skills are semantic groups: Languages, Web, Tools. Each skill item should be a sibling list item, not nested inside another skill card.
- Desktop uses three skill-group columns; tablet may use two; phones use one full-width group for legibility.
- Mobile-first layout from 360px through wide desktop; no horizontal overflow.
- Interactive targets should be at least 44px where practical.

## Accessibility and quality
- Maintain visible keyboard focus, semantic headings/lists/labels, and readable contrast.
- Respect `prefers-reduced-motion`; content must never depend on animation.
- Preserve all DOM IDs, JavaScript hooks, external URLs, local behavior, and Formspree form behavior.
- Verify navigation, project links, Study Shelf integration, and form states after changes. Clearly distinguish static checks from rendered browser testing.

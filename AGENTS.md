# Project instructions

Use the project-local UI/UX skill guides in `.agents/skills/` before design or interaction changes. They are lightweight project adaptations of the UI UX Pro Max skill collection, not the full upstream CLI/data package.

## Current approved direction: Stark Tactical
- Follow `design-system/MASTER.md`: restrained aerospace/mission-console styling, near-black surfaces, precise borders, Inter and JetBrains Mono, with limited ice-blue, gold and red accents.
- Keep the Arc Reactor as an original portfolio motif, but avoid copied Marvel logos, character art, franchise marks, or unsupported Stark Industries affiliation.
- Prefer sharp, compact, information-dense dossier layouts over bubbly cards, neon effects, heavy glassmorphism, fake metrics, or filler copy.

## Preserve
- AKHIL YADAV identity and truthful student-developer voice.
- Existing project descriptions, 2×2 Study Shelf screenshot gallery, Study Shelf live link and repository, GitHub and LinkedIn destinations, contact form endpoint and behavior.
- Existing DOM IDs and JavaScript hooks, including mobile navigation, GitHub repository cards, Study Shelf live status, and contact form fields.
- Vanilla HTML/CSS/JS stack; no framework or dependency for cosmetic changes.

## Quality gate
- Mobile first; no horizontal overflow, clipping, or overlapping content.
- Touch targets at least 44×44px where practical.
- Visible keyboard focus, readable contrast, semantic HTML, and reduced-motion support.
- Test mobile navigation, section anchors, project links, Study Shelf status, contact form states, and screenshot gallery after relevant changes.
- Do not claim browser/device testing unless it was actually performed.

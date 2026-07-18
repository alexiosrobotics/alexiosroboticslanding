# Alexios Robotics — Landing Page PRD

## Problem Statement
A landing page for a robotics startup called Alexios Robotics. An easily-updatable web presence shown to industrial & government customers, grant funders, researchers, and engineering partners. Currently working on a payload for Boston Dynamics Spot and pursuing DoW topics. Needs inquiry forms (general + engineering contract + funded research) and a newsletter signup (CRM API key to be attached later by owner).

## Audience / Personas
- Industrial leaders (buyers/partners)
- Government / DoW program officers & grant funders
- Researchers & engineering partners

## Art Direction
"Tactical Precision" — dark #050505, Signal Red #FF3B30 accent. Fonts: Chivo (headings), IBM Plex Sans (body), IBM Plex Mono (overlines/data). Blueprint grid borders, film-grain overlay, glass header. Motion: framer-motion reveals + parallax, Lenis smooth scroll, react-fast-marquee.

## Implemented (2026)
- Kinetic hero: masked line-by-line reveal + Spot image parallax + HUD labels
- Editorial marquee band (DoW / funded research / payloads)
- Capabilities bento grid (Spot payload program, autonomy, control software, R&D)
- Numbered manifesto chapters (sticky media + scroll reveals)
- Funded Research Contracts highlight section (SBIR/STTR/BAA)
- Contact section with Tabs: General / Engineering Contract / Funded Research -> POST /api/inquiries
- Newsletter signup -> POST /api/newsletter (dedupe on email; CRM sync hook via NEWSLETTER_CRM_API_KEY env)
- Footer with giant ALEXIOS logomark

## Backend API
- POST/GET /api/inquiries (filter by inquiry_type)
- POST/GET /api/newsletter (409 on duplicate email)
- MongoDB collections: inquiries, newsletter

## Backlog / Next
- P1: Owner to fill real copy (all content is editable placeholder)
- P1: Attach CRM via NEWSLETTER_CRM_API_KEY + implement sync in newsletter_signup hook
- P2: Admin view / email notifications (Resend) for new inquiries
- P2: Case studies / program detail pages; press & team sections

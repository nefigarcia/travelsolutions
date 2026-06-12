---
name: Creative Travel AI Advisor Project
description: Full-stack Next.js travel advising SaaS built for Creative Travel Solutions — advisor dashboard, AI itinerary builder, CRM, follow-ups, templates
type: project
---

Full Next.js 14 App Router application built from scratch.

**Why:** Travel advisor tool for InteleTravel-style workflow — manages leads, generates itineraries with AI, handles group/cruise inquiries, automates follow-ups, tracks commissions.

**Stack:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui components, Recharts, lucide-react, Zustand-ready

**Routes (all working):**
- `/` — Landing page
- `/dashboard` — Advisor dashboard with charts and pipeline
- `/intake` — Public client intake form
- `/itinerary-builder` — AI itinerary generator
- `/group-cruise` — Group/cruise inquiry handler
- `/clients` — Client CRM list
- `/clients/[id]` — Client detail profile
- `/trips` — Trip management list
- `/trips/[id]` — Trip detail with upsells and follow-ups
- `/follow-ups` — Follow-up automation queue
- `/templates` — Email/message template library
- `/vendors` — Vendor & destination library
- `/reports` — Analytics and revenue charts
- `/settings` — Advisor profile and AI settings

**Key files:**
- `lib/mock-data.ts` — All seed data (clients, trips, inquiries, templates, vendors)
- `lib/ai/mock-ai.ts` — Mock AI functions (generateItinerary, generateCruiseResponse, generateFollowUpSequence, etc.) — replace with real LLM later
- `lib/types.ts` — All TypeScript types
- `app/(advisor)/layout.tsx` — Shared sidebar layout for all advisor pages
- `components/AppSidebar.tsx` — Navigation sidebar

**How to apply:** Built and builds cleanly. Run `npm run dev` to start. To add real AI, replace functions in `lib/ai/mock-ai.ts` with Anthropic/OpenAI SDK calls.

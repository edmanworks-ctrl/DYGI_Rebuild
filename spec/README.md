# DYGI Website Rebuild — Spec Package v2

**Date:** December 2, 2026
**Supersedes:** Section 3 (the SDD package) of `DYGI.com rebuild.md` (Nov 27, 2026)
**Basis:** live crawl of dygi.org on Dec 2, 2026 + decisions confirmed with DYGI
**Status:** decisions locked; Day 0 human items outstanding

---

## Why v2 exists

The Nov 27 document assumed a WordPress site needing a rebuild. That premise is
out of date. As of Dec 2, 2026, dygi.org is a **Vercel-hosted Vite + React SPA**
built by a vendor, driven by **Sanity** (project `pz57gj4b`) and integrated with
**HubSpot** (forms, meetings, payment links). The rebuild direction has changed
from "replace WordPress" to **"replace the vendor frontend, reuse Sanity and
HubSpot."**

v2 also resolves contradictions inside v1: the 168+ vs 190+ metric fight is moot
(the live site renders **0+** for all three metrics), the newsletter is not empty
(17 posts), `dygidrive.com` is **DNS-dead**, and the proposed "Next.js or Astro"
stack is settled as **Next.js App Router**.

---

## Contents

| File | Purpose |
|---|---|
| `README.md` | This index |
| `decisions.md` | **The ledger.** D-01…D-08, the stack, the accepted defaults, open items |
| `portfolio-map.md` | **Portfolio map (Dec 7).** Which site each audience lands on; why Drive gets its own site (D-08) |
| `audit-findings.md` | Live crawl of Dec 2, 2026: stack evidence, route status, bugs, site generations |
| `requirements.md` | FR-01…FR-21 + NFRs + out of scope |
| `design.md` | IA/navigation, route map, booking flow + state machine, 404 behaviour |
| `redirects.json` | Machine-readable redirect matrix (legacy → new) |
| `content-model.yaml` | All content types, incl. booking types and the metrics toggle |
| `architecture.json` | Real stack, integrations, security, SEO, hosting |
| `tasks.json` | Execution backlog with honest estimates, risks, and owners |
| `day0-signoff.md` | **One-page sign-off sheet** — 10 questions, who answers, what each blocks |
| `snippets/env.example` | Environment variable template, 1:1 with `architecture.json` |

> Redirects are implemented in the app at `middleware.ts` + `redirects.json`, not
> in `next.config.js` — Next's config `redirects()` emits 308, and FR-09 requires
> a literal 301.

**Read order:** `decisions.md` → `audit-findings.md` → `requirements.md` →
`design.md` → `content-model.yaml` → `architecture.json` → `tasks.json`.

---

## The rebuild in one paragraph

Replace the vendor's Vite SPA with a **Next.js (App Router) frontend on Vercel**
that reuses the existing **Sanity** project and **HubSpot** portal. Consolidate
all money onto **Stripe** (store catalogue, donations). dygi.org links to the
separate **DYGI Drive site** with a teaser (D-08); the staff-gated in-house booking
engine and org inquiry are built there, not here. Fix the content-integrity
failures that are live today: three metrics rendering **0+**, past events listed
as upcoming, a malformed event date, a one-URL sitemap from January 2025, and no
robots.txt.

---

## Open items before Day 1

| # | Item | Owner | Blocking? |
|---|---|---|---|
| 1 | Verified metric values (or confirm the toggle-off default) | DYGI | No — toggle ships instead |
| 2 | Legal brand name from the 501(c)(3) determination letter / Form 990 | DYGI | Copy only |
| 3 | Google Play listing verified in Play Console | DYGI | `/app` link only |
| 4 | Store operations owner + analytics owner | DYGI | No — placeholder names |
| 5 | GitHub org for the new repo; Vercel owner of record | DYGI | Yes — T-06 |
| 6 | App promo video with captions, or confirm "not available" | DYGI | No — placeholder section |
| 7 | Booking & refund policy approved (default: deposit refundable until 7 days out) | DYGI | `/terms` copy |
| 8 | **DYGI Drive site URL** — `drive.dygi.org` assumed; confirm with Hal (portfolio map "still open" #3) | DYGI | Teaser CTA only — no dead link |

---

## How to use this package

1. Day 0: close the open items above; sign off `design.md` and `redirects.json`.
2. Day 1: scaffold against `architecture.json`; implement schemas from
   `content-model.yaml`; build pages per `design.md`.
3. Day 2–3: conversions (store, booking, forms, app, donate), then harden.
4. Launch gate: the definition of done in `tasks.json` (`T-23`).

Every requirement in `requirements.md` traces to a decision in `decisions.md` and
to evidence in `audit-findings.md`. If a requirement and a decision ever
disagree, the decision wins — and the requirement gets fixed.

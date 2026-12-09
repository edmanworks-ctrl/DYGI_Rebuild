# DYGI Website Rebuild — Requirements (v2)

Traces to `decisions.md` (D-01…D-08) and `audit-findings.md` (Dec 2, 2026 crawl).

---

## Objective

Replace the vendor-built Vercel frontend with a maintainable Next.js site that
reuses the existing **Sanity** project and **HubSpot** portal, and that turns
dygi.org into a working hub for **store orders, programme signups, partner
inquiries, and app downloads** — plus donations. **Drive bookings** are handled on
the separate `drive.dygi.org` site (D-08), which dygi.org links to with a teaser.

---

## Functional requirements

**FR-01 — Server-rendered core content.** Public pages render core content
server-side (SSG/SSR). No critical content — including events, posts, and
metrics — may depend on client-side JavaScript.

**FR-02 — Navigation and zero 404s.** Navigation matches `design.md`. Every
internal link resolves; zero internal 404s in production.

**FR-03 — Store (catalogue + Stripe Checkout).** `/store` renders a product grid
from CMS `Product` documents; each product opens a Stripe Checkout session.
Stripe supplies receipts; Stripe Tax applies; a webhook sends the order
notification email. **No cart and no inventory management in v1.**

**FR-04 — DYGI Drive teaser page (re-scoped by D-08).** `/dygi-drive` is a teaser
on dygi.org, not the booking page: one line on what the Drive is, why it exists,
the proof (schools that booked, the state fair), one photo or video, and two CTAs —
*Book a party* (to `drive.dygi.org`) and *Bring it to your school* (`/for-schools`).
It leaves out price, dates, inclusions, booking, and FAQ, which live on the Drive
site. It must never render "Coming soon" again.

**FR-05 — App page.** `/app` embeds the promo video with captions and links to
the App Store and Google Play. The Play link is published only after
verification in Play Console; a missing video asset renders a designed
placeholder section, never a broken embed or dead link.

**FR-06 — Split contact routes.** `/contact-dygi/business` and
`/contact-dygi/enroll` have separate routing, separate consent text, separate
destination mailboxes, separate HubSpot pipelines, and separate confirmation
emails. `/contact-dygi` is a chooser hub.

**FR-07 — Team page.** `/dygi-team` lists current roster with roles, bios,
approved headshots, alt text, and a recorded photo-permission status per person.

**FR-08 — Updates hub.** `/newsletter` lists published posts (17 existing) and
`/events` lists events with **status derived from dates** — past events never
appear under "Upcoming". Event records with a start but no end time either
derive a sensible end or are blocked from publishing. Empty states are designed,
not accidental.

**FR-09 — Redirects and 404.** Every legacy URL in `redirects.json` returns a
**301**. The 404 page offers search and top links.
*(Implementation note: served from `middleware.ts` because Next's config
`redirects()` emits 308 for permanent rules; verified 301 in the built app.)*

**FR-10 — Conversion analytics.** Track `store_purchase`, `drive_booking_click`,
`drive_inquiry_submit`, `app_download_click`, `youth_signup_submit`,
`business_inquiry_submit`, `donate_click`, and server-side `booking_confirmed`.
Tracking is gated behind consent.

**FR-11 — CMS roles and workflow.** Sanity Studio supports admin/editor/contributor
and draft → review → publish, with a draft-preview URL per content type.

**FR-12 — Accessibility.** All public pages meet WCAG 2.2 AA: keyboard operable,
visible focus, labelled forms, alt text on every image, contrast checked.

**FR-13 — Form security and youth data.** Every form has CSRF protection, rate
limiting, spam mitigation (honeypot + Turnstile), server-side validation, consent
capture with a logged consent version and timestamp, and data minimisation for
youth fields. No unnecessary child data is collected or retained.

**FR-14 — Performance budgets.** LCP < 2.5 s on 4G mobile, CLS < 0.1,
INP < 200 ms, at 360/768/1024/1440 widths.

**FR-15 — SEO.** Per-page title, meta description, canonical, Open Graph;
generated `sitemap.xml` and `robots.txt`; JSON-LD for `NGO`, `Event`, `Product`,
`Article`, `Person`, and `EducationalOccupationalProgram`.

**FR-16 — Metrics integrity.** A metric renders only when its section toggle is
on **and** the metric is marked `verified`. If no metric qualifies, the section
is absent. The site must never render `0+` or an unverified number.

**FR-17 — Drive booking engine.** > **Deferred by D-08.** This engine is built on
`drive.dygi.org`, not in the dygi.org rebuild. Kept here as that site's spec.
The booking flow: select location → date →
window → package → guardian/youth details + consent → Stripe Checkout deposit →
confirmation. Requirements:
- An **atomic capacity check** at hold creation.
- A `pending_payment` hold that **expires after 15 minutes** and releases the
  window.
- The window is confirmed only when the **Stripe webhook** reports success.
- Confirmation email to the guardian and notification email to staff (Resend).
- Best-effort HubSpot sync (Contact + Deal); sync failure must never fail the
  booking.
- Staff can move a booking through `confirmed → completed | cancelled | no_show`
  in Sanity Studio; refunds are manual in Stripe.
- No customer portal, no self-serve reschedule, no automated reminders in v1.

**FR-18 — Booking packages.** > **Deferred by D-08.** Built on `drive.dygi.org`.
`BookingPackage` carries price, deposit amount, inclusions, duration, status, and
**per-location price overrides**. The page and the flow read from one source of truth.

**FR-19 — For schools page (re-scoped by D-08).** `/for-schools` packages every
program for a school audience (Drive, Academy, Bootcamps, Tech Hub) and routes a
school to the business inquiry (`/contact-dygi/business`). The Drive-specific
organisation inquiry — a HubSpot deal in the Drive pipeline with venue, date range,
headcount, and goals — moves to `drive.dygi.org`; on dygi.org it is the for-schools
conversation.

**FR-20 — Donations.** `/donate` completes a one-time donation through Stripe
Checkout with a receipt. Recurring giving is v2.

**FR-21 — Trust pages.** `/privacy`, `/terms` (including booking and refund
policy), `/accessibility`, and `/safeguarding` are published and linked in the
footer.

---

## Non-functional requirements

**NFR-01** Uptime target 99.9%; the booking and store paths surface a graceful
error with an inquiry fallback rather than a dead end.

**NFR-02** Daily backups of Sanity content; restore tested before launch.

**NFR-03** Privacy: COPPA-aware handling of youth data, documented retention
policy, consent log retained.

**NFR-04** Security headers: CSP, HSTS, X-Frame-Options, Referrer-Policy.

**NFR-05** Mobile-first at 360/768/1024/1440.

**NFR-06** Routine content editing requires no developer involvement.

**NFR-07** A single payment rail (Stripe). No card data touches DYGI
infrastructure.

**NFR-08** The rebuild must not break the existing `apex → www` 307 or the
verified Search Console property.

---

## Out of scope for v1

- Cart, inventory management, variants, bundle discounts.
- Member portal / app login on the website.
- Customer self-serve cancel/reschedule and automated reminders.
- Recurring donations and campaign tooling (Givebutter/Zeffy).
- Multi-language.
- Full content rewrite of the 17 existing posts.

---

## Traceability

| Requirement | Decision | Evidence |
|---|---|---|
| FR-03 | D-01 | No store exists; HubSpot Payments has no catalogue |
| FR-04 | D-08 | Portfolio map: Drive teaser on dygi.org, booking on drive.dygi.org |
| FR-17, FR-18 | D-02, D-03, D-04, D-06 (deferred) | Booking engine moves to drive.dygi.org |
| FR-19 | D-08 | For-schools page on dygi.org; Drive org inquiry on Drive site |
| FR-11, FR-15 | D-05 | Sanity project + studio live; 1-URL sitemap |
| FR-16 | D-07 | `0+` rendering on `/about-dygi` |
| FR-08 | Default #11 | Past events under Upcoming; malformed Dec 23 |
| FR-09 | Default #10 | Legacy `/aboutdygi/` slug |
| FR-21 | §2.3 of v1 | No trust pages at all |


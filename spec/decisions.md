# Decision Ledger — DYGI Rebuild v2

Every decision below was confirmed with DYGI on Dec 2, 2026. Each carries the
evidence that drove it, so the reasoning survives staff turnover.

---

## D-01 — Commerce: Stripe Checkout + a real `/store` catalogue page

Product grid rendered from the CMS `Product` type; each item opens a **Stripe
Checkout session**. **No cart and no inventory management in v1.**
Receipts come from Stripe; tax via Stripe Tax; order notification via webhook.

*Evidence:* no storefront exists today (`/store` 404). The only payment rail in
production is HubSpot Payments (3 links), which has no catalogue or cart.

*Consequence:* `Product.variants` and `Product.inventory` are v2 fields. Mixed
carts and bundle discounts are out of scope in v1.

---

## D-02 — Booking: custom, in-house, on the new site

> **Superseded by D-08 (2026-12-07).** Drive booking now lives on its own site,
> `drive.dygi.org`. This decision is kept for the record; the booking engine is
> deferred from the dygi.org rebuild and is not built here.

The Drive booking is built inside the rebuild. It replaces the current HubSpot
Meetings flow for Drive bookings. `dygidrive.com` is **not** part of the picture:
it does not resolve (NXDOMAIN), so there is no dependency and no redirect.

*Evidence:* `dygidrive.com` returns "DNS name does not exist" (Dec 2, 2026). The
live booking mechanism is `meetings-na2.hubspot.com/steven-seley`, and
`/dygi-drive` is a 404 wrong-turn page — the vendor never shipped a Drive page.

*Consequence:* Steven's HubSpot Meetings link is retained only for **organisation
sales calls**, not Drive bookings.

---

## D-03 — Deposits vary per package × location

> **Deferred by D-08 (2026-12-07).** Package pricing and deposit logic move to
> `drive.dygi.org`; this stays the target for that build, not for dygi.org.

The booking flow is package-aware with per-package pricing and a per-location
price override.

*Evidence:* stated by DYGI; consistent with three distinct HubSpot payment links
found in the production bundle (likely three tiers). Those tiers seed the
`BookingPackage` documents.

---

## D-04 — Deposit collected at booking, via Stripe Checkout

> **Deferred by D-08 (2026-12-07).** The deposit-at-booking flow moves to
> `drive.dygi.org`; kept as the target for that build.

The slot is not confirmed until payment succeeds; a Stripe webhook marks the
booking `confirmed`. Refunds are manual from the Stripe dashboard in v1.

*Consequence:* requires an atomic capacity check and a **15-minute expiry** on
unpaid holds, or two families can pay for the same window. This is specified in
`design.md` and `requirements.md` (FR-17).

---

## D-05 — Build: replace the vendor frontend; reuse Sanity and HubSpot

A vendor/agency built the current Vercel app. DYGI has access. The rebuild
**replaces the frontend** and **reuses** the Sanity project (`pz57gj4b`, studio at
`dygi-studio.sanity.studio`) and the HubSpot portal.

*Evidence:* bundle contains `cdn.sanity.io`, `api.sanity.io`,
`dygi-studio.sanity.studio`, `meetings-na2.hubspot.com`, three
`payments-na2.hubspot.com` links, EmailJS, Cloudinary (`dynw7lxhc`), Mapbox, and
GA4 `gtag`.

*Consequence:* the 17 existing newsletter posts, 3 events, and all images stay
where they are — there is no content migration project. Only schema alignment.

---

## D-06 — Booking tracks: BOTH, on one `/dygi-drive` page

> **Superseded by D-08 (2026-12-07).** Both tracks move to `drive.dygi.org`. On
> dygi.org, `/dygi-drive` becomes a teaser that hands off to the Drive site; it no
> longer hosts the self-serve engine or the org inquiry.

| Track | Flow |
|---|---|
| **Families (self-serve)** | location → date → slot → package → guardian/youth details + consent → **Stripe deposit** → confirmed |
| **Organisations (quote-first)** | "Bring the Drive to your school or organization" → inquiry form → **HubSpot Deal** → Steven quotes → invoice deposit → confirmed |

The self-serve engine is **staff-gated**: staff open availability windows in
Sanity Studio. Until they do, the section shows "No dates currently open — send
an inquiry." The inquiry form is the **permanent fallback**, so the page can never
dead-end.

*Sub-defaults (overridable):* capacity = 1 party per window · windows are
free-form (staff set start/end per location/date) · deposit = flat per package,
balance due at the event and collected by staff · refund default "deposit
refundable until 7 days before" (needs sign-off for `/terms`) · service area = the
`/locations` list + "custom venue?" → inquiry · staff admin = Sanity Studio list
(no calendar UI in v1) · bookings sync to a HubSpot "Drive Bookings" pipeline,
non-blocking · the three HubSpot payment-link tiers become the seed packages.

*Evidence:* every Drive mention in the newsletter is an organisation/community
event (State Fair, YMCA, Sanneh Foundation, PWCC, 100 Black Men), and the current
tool is a sales meeting — but DYGI wants the self-serve party business too.
Gating the calendar makes the engine dormant rather than wasted if family demand
never materialises.

## D-07 — Metrics: CMS toggle, verified-only

The metrics section renders **only** when the section toggle is on **and** at
least one metric is `verified`. Otherwise the section is absent. The site must
never display `0+` again.

*Evidence:* `/about-dygi` currently renders `0+ Tech certifications`,
`0+ Site partnerships`, and `0+ Youth in DYGI programs`, because the Sanity
`Metric` values are unset. DYGI states the numbers are sensitive/undecided.

---

## D-08 — Portfolio split: dygi.org is the hub; DYGI Drive gets its own site

On 2026-12-07 DYGI published a **portfolio map** deciding which site each audience
lands on (captured verbatim in `portfolio-map.md`). It sits above this package and
settles where Drive *booking* lives.

### What it settles

| Item | Decision |
|---|---|
| dygi.org | The hub: why DYGI exists, every program, the proof. Sells the mission and routes people to the right product site. |
| DYGI Drive | Its own site at **`drive.dygi.org`** — one job: price, dates, what's included, instructors, pay, reminders. |
| `/dygi-drive` on dygi.org | A **teaser**: one line on what it is, why it exists, the proof (schools that booked, the state fair), one photo/video, and two buttons — *Book a party* (to Drive) and *Bring it to your school* (to For schools). Leaves out price, dates, inclusions, booking, and FAQ. |
| **For schools** | A **new dygi.org page** (`/for-schools`): "every program, packaged for a school". Not a route on Drive. |
| Academy vs Tech Hub | **Two pages** — `/programs/academies` and `/dygi-hub` are kept. Different lifecycle (Academy running now; Hub opening soon) and different CTAs. |
| The app | Linked-but-separate. `/app` explains it and links to the stores (verified-only); no deep integration this phase. |

### What is deferred (mark-not-delete)

The in-house booking engine — packages, availability windows, deposits, the state
machine, the org inquiry → HubSpot flow — moves to the `drive.dygi.org` build. In
**this** repository it stays specified (D-03, D-04, D-06; FR-17, FR-18; `design.md`
§§3–6; the booking types in `content-model.yaml`) but is tagged **deferred** and is
not built on dygi.org.

### The Drive URL is still open

The map lists "what web address the Drive commercials show" as unresolved. The
build uses one constant, `DRIVE_SITE_URL` (`lib/site.ts`, default
`https://drive.dygi.org`, flagged TBD). Until the subdomain resolves, the teaser's
*Book a party* button routes to the on-site Drive inquiry
(`/contact-dygi/business`) so dygi.org never dead-ends; set
`NEXT_PUBLIC_DRIVE_SITE_LIVE=true` to flip it to the Drive site once live.

**Supersedes:** D-02 (booking on the new site → `drive.dygi.org`), the on-page
booking of D-03/D-04/D-06, `design.md` §3 (Drive page structure) and §6 (org
inquiry); re-scopes FR-04, FR-17, FR-18, FR-19.

*Evidence:* `portfolio-map.md` (published 2026-12-07) and its four own-site tests —
Drive passes all four; Academy and For schools pass none.

---

## Stack (locked)

| Layer | Choice | Note |
|---|---|---|
| Frontend | **Next.js App Router**, TypeScript, Tailwind | Needs route handlers for Stripe webhooks and forms |
| Rendering | SSG for marketing pages; SSR/route handlers for forms, commerce, booking | FR-01 |
| CMS | **Sanity, existing project `pz57gj4b`** | Studio: `dygi-studio.sanity.studio` |
| Commerce | **Stripe Checkout** + Stripe Tax | Single payment rail |
| Booking | Deferred to `drive.dygi.org`; target detailed in D-02…D-04, D-06 | D-08 |
| CRM | **HubSpot, existing portal** | Pipelines: business, youth enrollment, drive bookings |
| Email | **Resend** | Replaces EmailJS; EmailJS retired at cutover |
| Images | Sanity CDN + existing Cloudinary (`dynw7lxhc`) | |
| Maps | Mapbox (existing) | Locations page |
| Analytics | GA4 (existing) + **Plausible on youth-facing flows** | Consent banner required |
| Hosting | **Vercel**; preserve apex 307 → `www.dygi.org` | Vendor deployment kept as rollback |
| Video | Mux or Cloudflare Stream with captions | Only once an asset exists |

---

## Accepted package defaults

| # | Item | Call |
|---|---|---|
| 1 | Metrics | **OVERRIDDEN** — CMS toggle, verified-only (D-07) |
| 2 | Brand name | Public: "Disinvested Youth Gaming Initiative" until the 501(c)(3) letter says otherwise; legal name in footer; App Store "Developed" reconciled in copy, not renamed |
| 3 | App page | `/app` with captioned video + both store links; Play link only after console verification; no video = placeholder section, never a broken embed |
| 4 | Donations | Stripe single-rail `/donate`, one-time in v1 |
| 5 | Assets | Reuse Cloudinary/Sanity; re-confirm headshot permissions; app video is the gap |
| 6 | Owners | Booking: Steven Seley · Content: Hal Reynolds · Store ops: **TBD** · Analytics: **TBD** |
| 7 | Repo/hosting | New repo in DYGI's GitHub org (**TBD**) · Vercel under DYGI · keep apex→www · vendor app kept for rollback |
| 8 | Analytics | GA4 + consent banner; Plausible on youth flows; FR-10 conversion events |
| 9 | Go-live | Staging + smoke checklist; Vercel alias swap; sitemap submission via existing Search Console verification |
| 10 | IA & redirects | **Keep live slugs** (`/about-dygi`, `/dygi-team`, `/get-involved`, `/locations`, `/contact-dygi`, `/newsletter`, `/events`); create missing routes; redirect legacy WordPress-era URLs |
| 11 | Events | Status derived from dates; fix the malformed Dec 23 entry; past events leave "Upcoming" |

---

## Withdrawn / rejected options

| Option | Why rejected |
|---|---|
| WooCommerce / keep WordPress | Contradicts the rebuild; no WordPress remains on the domain |
| Shopify Buy Button | Inventory and pickup are not needed for ≤15 low-stock SKUs; adds a second vendor |
| Keep HubSpot Meetings as the Drive booking engine | Cannot do package × location × slot with in-flow deposits; current UX is a 404 |
| Migrate booking to Cal.com/Calendly | Superseded by D-02 (in-house) |
| "v1 = mailboxes, CRM in v2" | Obsolete: HubSpot is already in production |
| Contentful | Sanity already exists and holds the content |
| Renaming live slugs to the v1 IA (`/about`, `/team`, `/sponsors`, `/contact`) | Costs SEO continuity for no functional gain |
| HubSpot Payments for the store | No real catalogue/cart; Stripe needed anyway for deposits |


# DYGI Website Rebuild — Design (v2)

Information architecture, route map, booking flow, and 404 behaviour.
Depends on `decisions.md`. Implements `requirements.md`.

---

## 1. Navigation — task-first, 5 groups + 2 buttons

```text
Logo ── Programs ▾ ── For schools ── DYGI Drive ── Store ── Get Involved ▾ ── About ▾ ── [Contact] [DONATE]

Programs ▾
  Academies                                         /programs/academies
  Bootcamps                                         /programs/bootcamps
  Locations                                         /locations
For schools                                         /for-schools
DYGI Drive (teaser; booking on drive.dygi.org)      /dygi-drive
Store                                               /store
Get Involved ▾
  Donate                                            /donate
  Sponsor                                           /get-involved
  Volunteer                                         /volunteer          [NEW]
  Partner with us                                   /partner            [NEW]
About ▾
  Mission & Impact                                  /about-dygi
  Team                                              /dygi-team
  News                                              /newsletter
  Events                                            /events
[Contact] (secondary button)                        /contact-dygi
[DONATE]  (primary button)                          /donate
```

Footer mirrors the groups, plus `/privacy`, `/terms`, `/accessibility`,
`/safeguarding`, social profiles, the legal name, and the 501(c)(3) line.

Rationale:
- **Five groups + two buttons** is the proven nonprofit ceiling (charity:water,
  Gates Foundation, UNICEF sit at 5–7 top-level items).
- **Task-first, not org-chart:** Programs (join), Drive (book), Store (buy),
  Get Involved (support), About (trust).
- **Donate is both nested and persistent** — the always-visible revenue CTA.
- **Volunteer** restores the orphaned internship programme from the old
  "Invest" page (IT support, social media, event management, graphic design,
  digital literacy).
- **Live slugs are kept** (`/about-dygi`, `/dygi-team`, `/get-involved`,
  `/contact-dygi`); nav labels change, URLs do not. `/volunteer`, `/partner`, and
  `/for-schools` are the new routes.

---

## 2. Route map

| Route | Type | Primary conversion | Data source |
|---|---|---|---|
| `/` | Home | Book Drive / Shop / Enroll | Page + Events + Products |
| `/programs` | Program hub | Enroll / find location | Programs + Locations |
| `/programs/academies` | Program listing | Register interest | Programs |
| `/programs/bootcamps` | Program listing | Register interest | Programs |
| `/for-schools` | School program hub | Business inquiry | Page |
| `/locations` | Location directory | Find location | Locations (+ Mapbox) |
| `/locations/[slug]` | Location detail (v1.1) | Directions / book | Location + Programs |
| `/dygi-drive` | Drive teaser (hands off to drive.dygi.org) | Book a party / For schools | Page |
| `/store` | Catalogue | Purchase | Products |
| `/store/[slug]` | Product detail | Buy now (Stripe) | Product |
| `/app` | App landing | Download | App metadata + video |
| `/about-dygi` | Mission & impact | Donate / Partner | Page + Metrics (toggle) |
| `/dygi-team` | Team directory | Contact | TeamMembers |
| `/get-involved` | Sponsor recognition | Sponsor inquiry | Sponsors + Form |
| `/volunteer` | Volunteer & internships | Apply | Page + Form |
| `/partner` | Partner / host the Drive | Inquiry | Form + HubSpot |
| `/newsletter` | Post listing | Read / Subscribe | Posts |
| `/newsletter/[slug]` | Post detail | Share / Subscribe | Post |
| `/events` | Event listing | Register | Events (derived status) |
| `/events/[slug]` | Event detail | Register | Event |
| `/contact-dygi` | Contact hub | Route inquiry | — |
| `/contact-dygi/business` | Business form | Submit | Form + HubSpot |
| `/contact-dygi/enroll` | Youth/family form | Submit | Form + HubSpot |
| `/donate` | Donation | Donate | Stripe |
| `/privacy` | Legal | — | Static |
| `/terms` | Legal (incl. booking & refund policy) | — | Static |
| `/accessibility` | Legal | — | Static |
| `/safeguarding` | Legal / trust | — | Static |
| `/book/success`, `/book/cancelled` | *(deferred → drive.dygi.org)* | — | Booking |
| `/checkout/success`, `/checkout/cancelled` | Store return states | — | Order |
| `/404` (not-found) | Error | Search / top links | — |

---

## 3. `/dygi-drive` page structure — teaser (D-08)

> **Superseded by D-08.** The booking flow that used to live here is built on
> `drive.dygi.org`. On dygi.org the page is a teaser that hands off.

1. **Hero** — one line on what the Drive is (a truck with gaming PCs and
   instructors that comes to you) + one photo. Two buttons: *Book a party* (to
   `drive.dygi.org`) and *Bring it to your school* (`/for-schools`).
2. **Why it exists** — it takes DYGI to kids wherever they are.
3. **The proof** — schools that booked, the state fair.
4. Leaves out price, dates, inclusions, booking, and FAQ — those live on Drive.

### Self-serve flow — deferred to drive.dygi.org (D-08)

```text
/dygi-drive
  → select location
  → select date (from open windows only)
  → select window (capacity remaining > 0)
  → select package (price + deposit, per-location override applied)
  → details form (guardian name/email/phone, youth name(s)/age(s), notes)
  → consent (terms + privacy + photo consent, version logged)
  → POST /api/booking/hold      → creates Booking(status=pending_payment), atomic capacity check
  → POST /api/booking/checkout  → Stripe Checkout session, metadata.bookingId
  → redirect to Stripe
---

## 4. Booking state machine

> **Deferred by D-08 (2026-12-07).** This state machine is built on
> `drive.dygi.org`. Kept here as that site's spec; not part of the dygi.org build.

```text
                 ┌──────────────┐
   inquiry ─────▶│  inquiry     │  (org track only; lives in HubSpot)
                 └──────────────┘

   family flow:
   ┌─────────────────┐   stripe session created
   │ pending_payment │◀──────────────────────────┐
   └────────┬────────┘                           │
            │ 15 min elapsed, no webhook          │
            ▼                                     │
      ┌───────────┐                               │
      │ expired   │  capacity released            │
      └───────────┘                               │
            │ webhook: checkout.session.completed │
            ▼                                     │
      ┌───────────┐                               │
      │ confirmed │───────────────────────────────┘
      └─────┬─────┘
            │ staff action (Sanity Studio)
      ┌─────┼──────────┬───────────┐
      ▼     ▼          ▼           ▼
  completed cancelled  no_show   (refund: manual in Stripe)
```

**Concurrency rule (do not simplify this away).** Two families can reach
checkout for the same last slot. Therefore:

1. `POST /api/booking/hold` performs an atomic capacity check and creates the
   `Booking` with `status=pending_payment` **before** any Stripe session exists.
2. Capacity is computed as
   `window.capacity − count(bookings where status in [pending_payment, confirmed])`.
3. If capacity is `0`, return `409` and the UI shows the next open window or the
   inquiry fallback.
4. A scheduled job (or lazy sweep on read) expires `pending_payment` rows older
   than 15 minutes, releasing capacity.

---

## 5. Availability model (staff-gated)

> **Deferred by D-08 (2026-12-07).** Availability windows live on
> `drive.dygi.org`; not part of the dygi.org build.

`AvailabilityWindow` documents in Sanity Studio:

| Field | Purpose |
|---|---|
| `location` | Reference to a Location |
| `date` | Service date |
| `startTime` / `endTime` | Free-form window (no fixed durations) |
| `capacity` | Parties that fit in this window (default 1) |
| `packages` | Which BookingPackages are offered in this window |
| `notes` | Internal only |

Rules: past dates are hidden automatically; windows with remaining capacity `0`
are shown disabled; staff create windows as far ahead as they like. When **no**
future windows exist, the page renders the inquiry prompt (FR-04).

---

## 6. Organisation inquiry flow

> **Re-scoped by D-08 (2026-12-07).** On dygi.org, "For schools" (`/for-schools`)
> routes to the business inquiry. The Drive-specific quote flow below moves to
> `drive.dygi.org`.

```text
/dygi-drive → "For schools & organisations"
  → form: organisation, contact name, email, phone, venue + address,
          preferred date range, headcount, goals/notes, consent
  → POST /api/inquiry/drive
      ├─ HubSpot: Contact + Deal in "Drive Bookings" pipeline (stage: New Inquiry)
      ├─ Resend: confirmation to submitter + notification to staff
      └─ graceful failure: store submission, email staff, show success
  → success page with Steven's meetings link (optional next step)
```

---

## 7. Store flow (D-01)

```text
/store  → product grid (CMS Product, status=active)
/store/[slug] → detail + "Buy" button
  → POST /api/store/checkout → Stripe Checkout session (line item = product price)
  → /checkout/success | /checkout/cancelled
  → Stripe webhook checkout.session.completed
      ├─ Resend: order notification to staff
      ├─ (optional) Resend: receipt is sent by Stripe automatically
      └─ GA4/Plausible: store_purchase
```

No cart, no stock counts. `shippingProfile` decides whether Stripe Checkout
collects a shipping address (standard) or not (pickup/digital).

---

## 8. Contact split (FR-06)

| Route | Destination | Consent text | Confirmation |
|---|---|---|---|
| `/contact-dygi/business` | partnerships@ mailbox + HubSpot partnerships pipeline | Business contact consent | Yes |
| `/contact-dygi/enroll` | programs@ mailbox + HubSpot enrollment pipeline | Guardian + youth-data consent | Yes |

---

## 9. 404 behaviour (FR-09)

The 404 page carries: a short message, a search field, and top links (Home,
DYGI Drive, For schools, Store, Events, Contact). It must be a real `not-found` route —
today the SPA returns the homepage for unknown paths, which hides broken links
instead of surfacing them.

---

## 10. Content-integrity rules

- **Events:** `status` is derived, never stored as "upcoming". An event without
  an end time either gets a derived end (`start + 2h`) or is blocked from
  publishing. This kills the "December 23, 2026 — 8:28 AM -" class of bug.
- **Metrics:** section renders only with `sectionToggle = true` **and** at least
  one `verified` metric (FR-16).
- **Posts:** 17 existing posts keep their slugs and authors; no migration.

---

## 11. Responsive and interaction notes

Breakpoints 360 / 768 / 1024 / 1440. Booking and checkout are mobile-first —
most family bookings will happen on a phone. Every interactive control is
keyboard reachable with a visible focus ring; the booking flow is a single
linear path with a persistent summary of the chosen package, date, and deposit.

---

## 12. UX principles & interaction patterns

**Principles**

1. **Mobile-first.** Most family bookings and donations happen on a phone; every flow must be thumb-complete at 360px.
2. **One primary action per screen.** Never two competing primary buttons.
3. **Clarity over cleverness.** Plain labels: "Book the Drive", "Donate", "Send message".
4. **Trust above the fold.** Social proof and reassurance appear before the ask.
5. **Never a dead end.** Every empty, error, or sold-out state offers a recovery path.

### 12.1 Booking flow (`/dygi-drive`) — deferred to drive.dygi.org (D-08)

- Four steps: **Location → Date & time → Package → Details & deposit**, with a step indicator.
- **Sticky summary bar** carrying package, date, and deposit through every step.
- **Minimal youth fields**: first name + age only (data minimisation).
- **15-minute hold countdown** ("Your slot is held for 14:32") so a lost hold is never silent.
- Deposit **and** balance due shown on the summary — no surprise at the event.
- Payment step carries "Secure checkout · Powered by Stripe" and the refund-policy link.
- Confirmation: "You're booked", what happens next, add-to-calendar.
- No availability → the self-serve block becomes the inquiry prompt. The page never dead-ends.

### 12.2 Forms

- **Split first, then short**: two cards (Business / Youth & family), each ≤ 6 fields.
- Validation on blur, an error summary at the top, `aria-live` announcements.
- Consent is one plain-language checkbox linking to `/privacy`.
- Autofill-friendly field types (`autocomplete="name email tel organization"`).
- Success states say what happens next and to which address.
- Email, phone, and social shown alongside every form — a form is never the only path.

### 12.3 Donations

- Persistent **Donate** button in the header on every page.
- Suggested amounts with impact framing ("$25 = one student's session").
- Three fields: amount → name/email → pay.
- Reassurance at payment: 501(c)(3), tax-deductible, secure.
- Recurring designed for but shipped in v2.

### 12.4 Navigation & mobile

- Sticky header with Donate always visible.
- Full-screen mobile menu with 44px+ targets, not a cramped dropdown.
- Breadcrumbs on depth-2+ pages (Home / Programs / Bootcamps).
- Active/current page state everywhere.

### 12.5 Store

- Price and availability visible on every card; "Buy" is unambiguous about single-item checkout.
- Quantity selector even without a cart (buy N of one item).
- Confirmation plus Stripe receipt, and a clear "back to store".

### 12.6 Trust (a conversion feature, not decoration)

- Partner / "as seen at" logos on Home and the Drive page (State Fair, YMCA, Sanneh Foundation).
- Testimonials with consent near every ask.
- Verified metrics with the reporting period stated.
- 501(c)(3) line in the footer and on every money page.

### 12.7 Accessibility as UX

- Focus moves to the top of each booking step and into the mobile menu when opened.
- `aria-live` for validation errors and the hold countdown.
- 44×44px touch targets, visible focus ring, no keyboard traps (Radix primitives).

### 12.8 Perceived speed

- Skeleton loaders on card grids instead of layout shift.
- Loading states on Book / Donate during redirects.
- Link prefetch on the primary nav (Next Link default).

### 12.9 Empty and error states

| State | What the user sees |
|---|---|
| No upcoming events | "New events are announced here — subscribe" |
| No Drive availability | The inquiry form, inline |
| Payment cancelled | Friendly return screen, try again, email fallback |
| 404 | Search and top links (built) |

### 12.10 Motion

150–200ms ease transitions, subtle card lift on hover, and
`prefers-reduced-motion` respected throughout.

---

## 13. Wireframes (content priority)

**HOME**

```text
┌ STICKY NAV · Programs · For schools · Drive · Store · Get Involved · About · [Contact] [DONATE]
├ HERO (navy) headline + subline · [Explore programs] [Book the Drive]
│  trust strip: 501(c)(3) · Minneapolis Foundation · verified youth count
├ AUDIENCE CARDS  For families · For students · For donors
├ METRICS (only when verified)
├ DYGI DRIVE band → [See the Drive] [For schools]
├ PROGRAMS preview (3 cards)
├ UPCOMING EVENTS (derived, max 3)
├ TESTIMONIAL + PARTNER LOGOS
└ CTA band → Get involved · Donate
```

**DYGI DRIVE**

```text
┌ HERO "DYGI Drive" + one photo · [Book a party] [Bring it to your school]
├ WHY IT EXISTS (one line + why)
├ THE PROOF (schools that booked · state fair)
└ CTA band → Book a party (Drive) · For schools
```

**GET INVOLVED**

```text
┌ HERO "Support DYGI"
├ 4 cards: [Donate] [Sponsor] [Volunteer] [Partner with us]
├ SPONSOR TIERS table — Executive · Platinum · Gold · Community (named)
├ 501(c)(3) tax note + Minneapolis Foundation line
├ VOLUNTEER & INTERNSHIP openings
└ CTA band
```

---

## 14. Theme — light and dark

Theme is a first-class part of the design system, not an afterthought. It switches
via a `dark` class on `<html>`; tokens swap underneath, so components never
branch on theme.

### Token values

| Token | Light | Dark |
|---|---|---|
| `--surface` | `#FFFFFF` | `#052A37` (a shade darker than navy so heroes/footers still separate) |
| `--ink` | `#073B4C` | `#FFFFFF` |
| `--muted` | `#4A5A66` | `#A9BCC8` (≈7:1 on dark surface) |
| `--line` | `#E1E7EF` | `rgb(42 74 85)` |
| `--navy` | `#073B4C` | `#073B4C` (unchanged — hero/footer surfaces) |
| `--accent` | `#F28C28` | `#F28C28` |
| **`--link`** | `#B45309` (4.6:1 on white) | `#F28C28` (≈6:1 on dark) |

`--link` is the only token that must change role: `#B45309` fails on a dark
surface, and `#F28C28` fails on white. Every link uses the semantic `text-link`
utility so this stays correct in both themes.

### Behaviour

- **No flash:** a small inline script in the document head applies the class
  before first paint.
- **Preference:** saved choice in `localStorage` (`theme`) wins; otherwise the
  OS `prefers-color-scheme` decides.
- **Toggle:** header control, `aria-pressed`, labelled "Switch to dark/light
  mode", 44px target. Also exposed in the mobile panel.
- **`color-scheme`** is set per theme so native form controls and scrollbars match.
- Focus ring follows `--ink` (navy on light, white on dark), with an explicit
  white override inside navy sections.

Dark mode is verified by checking the compiled CSS carries the `.dark` block and
by rendering both themes before launch (T-18).


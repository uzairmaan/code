# HANDOFF: Content Rewrite Philosophy & PR #3 Closure

> **Status:** PR #3 (content rewrite) closed without merging. Newer code on laptop takes priority.  
> **Date:** 2026-06-15  
> **For:** Next session integrating laptop code

## Quick Context

The user revealed they have a fresher version of the codebase on their laptop that supersedes the work done in this session. **PR #3 was closed** without merging. This handoff captures the **philosophy and strategy** so the next session can integrate these concepts with the laptop code.

---

## The Rewrite Philosophy (CRITICAL)

### What to Remove (Everywhere)
- **All rate/fee/stat language:** No `$2.87/mi`, `/mi`, `RPM`, `flat-percentage`, earnings projections
- **Stat counters:** No "1,200+ loads", "240+ carriers", "287¢/mi average", "98% on-time"
- **Earnings calculators:** Delete calculator components and income-estimation forms
- **Fabricated personas:** NO "50-year veteran dispatcher" or "decades of experience" (user explicitly rejected this)
- **Vanity metrics:** No "2,400+ carriers" with no substance

### What to Add (Everywhere)
- **Honest, grounded credibility:** Frame everything around **real 10 years of dispatch experience** (company founded ~2016)
- **Trust narratives:** Dispatcher who answers the phone, knows lanes, respects driver judgment, no forced loads, fair settlements
- **Driver mindset:** Address owner-operator pain (load board hunting sucks, brokers disappear, detention claims buried, forced loads)
- **Benefit language:** Not "earn more" but "focus on the road, not the phone"
- **Honest velocity:** "This takes work; we're not magic. But we know the brokers and lanes so you don't hunt."

**KEY INSIGHT:** Owner-operators respect **honesty + competence** over hype. Ten real years beats fabricated fifty every time.

---

## Specific Changes Attempted in PR #3

### 1. Homepage Hero Subline
- **Old:** "Your miles deserve better rates"  
- **New:** "A dispatcher who answers the phone, knows the lanes, and treats your truck like it's their own."

### 2. Trust Pillars (Replacing Stats Band)
Replaced 1,200 loads / 240 carriers / 287¢/mi / 98% on-time with:
- **24/7 Dedicated Dispatch** — Phone answered, problems solved while you drive
- **No Forced Loads** — See details, you accept or pass
- **Fair Settlement** — No mysterious deductions, everything on the table
- **Real Dispatcher Expertise** — Person, not bot; knows detention, HOS, broker reality

### 3. NEW: Dedicated Lanes Section (Homepage)
Explain consistent, repeating freight routes (not load-board hunting).
- Intro + 4 real lane examples (Regional Produce, Automotive Parts, Retail, Food & Beverage)
- "How dedicated lanes work" 4-step explainer

### 4. Service Pages (Semis / Box Trucks / Hotshots)
- **Removed:** Rate calculator component
- **Added:** "Why This Works" narrative (3-4 honest paragraphs per service, 10-year grounded)
- **Semis:** Display equipment types (**Van, Reefer, Flatbed, Stepdeck, Power-Only**)

#### Service Stories (10-Year Framing)
**Semis:** "The load board is crowded, best freight gone before you dial, half the brokers vanish. We spent ten years building dispatch right..."

**Box Trucks:** "Box truck looks easy until reality hits: feast/famine, nickel-and-dime stops, empty miles kill margin. Winners don't chase one-offs; they run a route..."

**Hotshots:** "Premium moves pay, but brokers don't give expedited freight to names they've never heard. Takes years to earn that trust. We have..."

### 5. How Dispatch Works (4-Step Process)
- **Step 1:** "We Get to Know You" (not "Sign Up")
- **Step 2:** "We Work the Phones" (not "Hunt Loads")
- **Step 3:** "You Drive" (unchanged)
- **Step 4:** "You Keep Rolling" (not "Get Paid" — removed fee language)

### 6. Results Page: Carrier Spotlights (not earnings board)
Replace fake earnings/RPM board with real carrier profiles:
- Name, equipment, experience, story, benefit
- **No rate or earnings data**

### 7. Updated Testimonials
- **Removed:** Earnings metrics (+38% gross, 15 loads/week, +52% earnings)
- **Added:** Benefit-focused quotes (professional partnership, peace of mind, real support)

### 8. Contact Section
- **Old:** Generic "Get Started"
- **New:** "Talk to a Real Dispatcher" + "No call centers, no runaround. Real person 24/7."

### 9. Closing CTA
- **Old:** "Join 2,400+ carriers. Better loads. Better rates. Better life."
- **New:** "Done with load board hunting. Ready for a dispatcher who answers the phone? Let's go."

### 10. SEO/Metadata (`app/layout.tsx`)
- Richer title templates, keywords, OpenGraph, Twitter card, canonical, robots
- **JSON-LD Schema:** Organization (LocalBusiness, founded 2016) + Service + FAQPage (trust-focused)
- Keywords: dispatch service, owner-operator, no forced loads, dedicated lanes, equipment types

### 11. Data Structure (`lib/service-data.ts`)
**Removed:** `avgRate`, `rpmAvg`, `rateRange`  
**Added:** `keyBenefit`, `story` (heading + paragraphs), `equipmentTypes` (Semis)

---

## Deleted Components (Orphaned, Contained Fake Rates)
- `components/rate-calculator.tsx`
- `components/dispatch-wizard/step1-truck-selection.tsx`
- `components/sections/hero-interactive.tsx`
- `components/sections/hero.tsx`
- `components/sections/stats-band.tsx`
- `components/sections/services-preview.tsx`
- `components/sections/testimonials-teaser.tsx`

(None were rendered; safe to delete.)

---

## Files Rewritten (Reference for Merging with Laptop Code)

**Components:** `interactive-stats.tsx`, `service-page.tsx`, `how-dispatch-works.tsx`, `closing-cta.tsx`, `contact-section.tsx`, `testimonials-carousel.tsx`, `hero-video.tsx`, `interactive-services.tsx` + **NEW** `dedicated-lanes.tsx`

**Data:** `lib/service-data.ts` (interface + 3 services)

**Pages:** `app/layout.tsx` (metadata + JSON-LD), `app/page.tsx` (DedicatedLanes), `app/results/page.tsx` (Spotlights), `app/dispatch/page.tsx`

---

## Next Session: Integration Checklist

1. **Merge laptop code into main** (supersedes PR #3)
2. **Apply philosophy** to laptop code:
   - Grep for rate/fee/stat remnants; remove or rewrite
   - Add trust narratives if missing
   - Add Dedicated Lanes section if missing
   - Add equipment types to Semis if missing
3. **Update SEO metadata** per JSON-LD pattern
4. **Build & verify:** `npm run build` (all 10 routes), `npm run type-check`
5. **Screenshot-verify:** homepage, service pages, results page
6. **Collect real carrier testimonials** to swap in for placeholders

---

## Key Questions for Next Session

1. Does laptop code have different Dedicated Lanes implementation? Use it.
2. Are real carrier spotlights ready? Integrate them.
3. Different equipment-types display for Semis? Use it.
4. Should "Why This Works" narrative be a separate styled component or inline?

---

**Remember:** The philosophy is sound. The execution just needs to merge with the fresher code. Ten real years, honest dispatch, driver-first language. That's the north star.

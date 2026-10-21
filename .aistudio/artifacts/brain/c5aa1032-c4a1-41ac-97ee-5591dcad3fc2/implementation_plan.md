# UX Simplification & Visual System Harmonization Plan

This plan establishes a focused, step-by-step roadmap to simplify the UX across Analytics, Offers, Tactics, and Campaigns, while enforcing a clean typography scale (Poppins + Inter), an exact 6-color palette, and intuitive workflows.

---

## 1. Analytics Section Simplification & Horizontal Buyer Personas

### A. Remove Redundant Action Buttons & Sync Indicators
- **Component**: `src/components/GrowthAnalyticsEngine.tsx`
- **Actions**:
  - Remove the **"Lead Engine Plan"** navigation button from the top-right header action bar (leaving only Target Market Insights and Save Scenario).
  - Remove the **"Lead Engine Plan & Target Market Synced"** pulsed badge in the Analytics header.
  - Remove the **"Marketing & Sales Analytics"** badge pill from the Analytics header.
  - Retain the clean, prominent title "Analytics" and mode switcher (5-Pillar Matrix, Attribution Split, Saved Scenarios).

### B. Horizontal Segmentation Buyer Personas Strip
- **Current State**: Personas are rendered as wrapped inline tags below segment metadata.
- **Update**: Re-architect into a dedicated, clean horizontal card strip:
  - Header label: `Segmentation (Buyer Personas)`
  - Responsive horizontal flex/grid row displaying each sub-market persona in a structured mini-card:
    - Persona Name (bold text-xs, Poppins/Inter)
    - Expected AOV badge (font-mono text-[10px], `#183A27` on `#E0F4ED`)
    - Priority Level indicator
    - Pain point & acquisition channel tag

---

## 2. Offers Section Refinement

### A. Remove Hormozi $100M Heading & Rebrand to Offer Optimization
- **Component**: `src/components/GrandSlamOfferCard.tsx`
- **Actions**:
  - Locate line 342: Replace `"Alex Hormozi $100M Offer Architecture & Campaign Settings"` with **`"Offer Optimization"`**.
  - Simplify the explanatory subtitle to: `"Guarantees, value bonuses, and campaign flight settings"`.
  - Ensure the offer score badge and collapse/expand trigger adhere cleanly to the standard font hierarchy.

---

## 3. Strict Typography & Standardized Font Scale

### A. Font Families (Poppins & Inter Only)
- **`index.html`**: Update Google Fonts link to import only **Poppins** (400, 600, 700, 800) and **Inter** (400, 500, 600, 700). Remove unnecessary secondary font families.
- **`src/index.css`**:
  - Enforce body/UI font: `'Inter', sans-serif`.
  - Enforce headings (`h1, h2, h3, h4, h5, h6, .font-poppins`): `'Poppins', sans-serif`.

### B. Uniform Font Scale Discipline
- **Minimum Font Size**: `10px` (`text-[10px]`). Remove any microscopic `text-[8px]` or `text-[9px]` across cards, badges, and counters, normalizing them to `10px`.
- **Average Body/Label Size**: `12px` (`text-xs`). Applied consistently to descriptions, table rows, button labels, and metadata.
- **Titles & Headings**: Bold and visually distinct (`text-sm` font-bold for card titles, `text-base` / `text-lg` for section headers, `text-xl` / `text-2xl` for primary dashboard titles).

---

## 4. Cohesive Brand Color Palette Enforcement

Align all global CSS variables and component styling strictly to the 6 specified hex colors:
- **`#183A27`**: Deep Forest Ink (primary text, high-contrast dark buttons, active tab indicators)
- **`#429E69`**: Vibrant Emerald Accent (primary CTA, active progress, success metrics)
- **`#E0F4ED`**: Mint Light Tint (pill badges, hover backgrounds, subtle highlight surfaces)
- **`#F8FAF9`**: Background Neutral (calm, clean app canvas background)
- **`#F2FBF8`**: Surface / Card Background (soft mint-tinted elevated card background)
- **`#E1E7E4`**: Border / Divider Neutral (subtle structural divider lines and borders)

Update `:root` in `src/index.css` to map these exact tokens, eliminating rogue blues, purples, and arbitrary gray values from standard UI cards.

---

## 5. Team Wellness Relocation to Tactics

### A. Remove Wellness Card from Team Tab
- **Component**: `src/App.tsx`
- **Action**: Remove the standalone Team Wellness card (`lines 2754–2779`) from the Team tab. This ensures the Team tab focuses purely on the permanent salaried core team table as requested.

### B. Integrate Team Wellness as a Tactical Action in Tactics
- **Component**: `src/data/actionCatalog.ts` & `src/components/ActionAllocationDashboard.tsx`
- **Action**:
  - Add or connect a dedicated **Team Wellness Initiative** tactic (`act_team_wellness`) in the Tactics engine under the Operations/Administration category.
  - Allow users to allocate focus hours directly to Team Wellness within the tactics list, with direct feedback on stress index reduction and cost scaling.

---

## 6. Campaigns Tab: Launch Phase 1 & Standalone Responsive Phase Navigation

### A. Launch Directly into Phase 1 (Attract) from Campaign Row
- **Component**: `src/App.tsx`
- **Actions**:
  - Update the campaign row click handler in the Campaigns Table (`lines 3690–3740`) so clicking a campaign activates that campaign and launches directly into **Phase 1: Attract (`before`)** instead of defaulting to Phase 2.
  - Update row quick-action buttons so the primary button is **"Phase 1 (Attract)"**, followed by Phase 2, Phase 3, and Phase 4.

### B. Standalone Responsive Phase Navigation Below Campaigns Table
- **Component**: `src/App.tsx`
- **Actions**:
  - Remove the cramped phase switcher from the top header bar.
  - Position a dedicated **Phase Navigation Stepper / Bar** in an isolated area below the campaigns table.
  - Make this phase bar fully responsive (horizontal scrolling or responsive grid on mobile/tablet):
    1. **Phase 1: Attract (Before)** — Audience targeting, lead magnets, ad hooks
    2. **Phase 2: Convert (During)** — Nurturing, sales conversion, offer delivery
    3. **Phase 3: Retain (After)** — Customer onboarding, retention, referrals
    4. **Phase 4: Scale (Machine)** — Autonomous workflows, delegation, flywheel
    5. **Full Canvas (12 Cards)**
  - Clearly highlight the currently selected phase with `#183A27` or `#429E69` styling.

---

## 7. Tactics Tab: Eliminate Funnels Categories Slider

### A. Remove Cumbersome Funnels Slider
- **Component**: `src/components/ActionAllocationDashboard.tsx`
- **Actions**:
  - Remove the Funnel Stages filter strip (`Funnel: All / Top / Middle / Bottom` and lines 487–504).
  - Retain the clean primary Category filter buttons (`All`, `Marketing`, `Operations`, `Administration`).
  - Eliminate the multi-tier sliding friction so the tactics grid is immediate and unobstructed.

---

## 8. Tactics Side Panel: Matching-Only Freelancers Table

### A. Contextual Matching Filter for Freelancers
- **Component**: `src/components/ActionAllocationDashboard.tsx`
- **Actions**:
  - Filter freelancers strictly to those relevant to the selected tactic:
    - Match by tactic category and required skill tags (e.g., Video Creator only shows for video/creative tactics, and is **hidden** for automated email sequences, direct messaging, or B2B inbound).
    - If a freelancer does not match the active tactic, they are not rendered.

### B. Clean Minimalist Freelancer Table
- Replace bulky side-panel freelancer cards with a simple, compact table:
  - **Columns**:
    1. **Name** (bold text-xs with avatar initials)
    2. **Cost** (e.g., `$1,800/mo`)
    3. **Action**: Simple **"Hire"** button (or "Assigned" checkmark)
  - Clicking the row or freelancer name opens their detailed profile in the Team section or opens their detail dossier modal.

---

## Implementation & Verification Order

1. **Phase 1: Design Tokens & Typography**: Update `index.html` and `src/index.css` for Poppins + Inter, min 10px / avg 12px font scale, and the 6-color palette.
2. **Phase 2: Analytics & Offers Cleanup**: Update `GrowthAnalyticsEngine.tsx` (remove Lead Engine Plan button/sync info, format buyer personas horizontally) and `GrandSlamOfferCard.tsx` (rebrand Hormozi text to Offer Optimization).
3. **Phase 3: Tactics Streamlining & Freelancer Matching Table**: Update `ActionAllocationDashboard.tsx` (remove Funnels slider, build matching-only freelancer table with Name/Cost/Hire button, integrate Team Wellness tactic).
4. **Phase 4: Team Wellness & Campaigns Restructure**: In `App.tsx`, remove Wellness card from Team tab, enable Phase 1 campaign launching, and place the responsive 4-phase navigation in a standalone area below the campaigns table.
5. **Phase 5: Verification**: Run `compile_applet` and `lint_applet` to confirm zero compilation or type errors.

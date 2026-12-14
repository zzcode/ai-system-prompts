# Phase 1: inventory, keyword architecture, internal/external link plan (2026-12-14)

## Asset inventory (282 built pages before this change)

### Keep and strengthen (~24 URLs) — differentiated, defensible
- Escrow: `/finance/escrow-analysis-checker`, `/guides/why-did-my-escrow-payment-go-up`
- Unemployment: `/finance/unemployment-benefits-by-state`, `/guides/how-much-unemployment-will-i-get`
  (next: 51 state pages from `src/data/unemployment-states.js`, each with official agency source + reviewed date)
- Construction: `/construction/material-planner`, concrete/paint/tile/square-footage calculators, `/construction`
- Amazon sellers: `/finance/amazon-promotion-profit-calculator`
- Legacy asset: `/tools/excel-to-json` (restored real tool, original canonical route)
- Supporting finance with worked examples: loan, compound interest, mortgage + related guides
- Homepage, `/finance`, compliance pages (about/contact/privacy/terms)

### Keep but downgrade (205 URLs) — live, out of main sitemap, no noindex yet
- `/convert/*` numeric conversion pages. Reason: 73% of the sitemap, homogeneous
  template, dilutes crawl/quality signals for core tools. Pages stay reachable
  from `/converters` directory. Revisit with Search Console data: pages with
  impressions return to the sitemap; persistent zero-impression pages become
  noindex candidates. Deleting now, without GSC data, risks removing the only
  pages that may already earn impressions.

### Keep, secondary (~53 URLs)
- Generic finance/health/math/date-time/everyday calculators and remaining
  guides. They stay indexed and in category directories but are not promoted
  on the homepage and get no new variants. Near-duplicates to merge later
  (with 301s, after GSC check): hourly-to-salary vs salary, bmr vs tdee/calorie,
  days-from-today vs date calculator.

### Delete now: none
No page is deleted in this PR. Deletion candidates above need impression data
first; the PR is the review point, production is untouched until merge.

## New architecture (dual market)

```
/                         EN hub: escrow / unemployment / materials / Amazon (4 featured)
├─ /finance               hub → escrow checker, unemployment by state (+51 state pages next),
│                         amazon promotion, loan/compound/mortgage + guides (closed loop)
├─ /construction          hub → material planner ⇄ concrete/paint/tile/square-footage
├─ /guides/*              long-tail intent pages, each links to its tool + hub
├─ /converters, /health, /math, /date-time, /everyday   secondary directories
├─ /convert/*             live, directory-linked, out of main sitemap
└─ /th                    TH hub (hreflang th ⇄ en home, x-default = en)
   ├─ /th/promptpay-qr
   ├─ /th/vat-withholding-calculator
   ├─ /th/buddhist-year-converter
   └─ /th/land-unit-converter
```
Thai pilot choice: small-merchant/freelancer tools over numerology. Rationale:
fits the KodaTools brand and AdSense safety, local-only calculation is a real
differentiator, and each tool has a distinct task (not a template variant).
Numerology/dream long-tail remains a later experiment only if the pilot shows
Thai impressions; it would need entertainment disclaimers and share-image design.

hreflang: only equivalent pages are paired (home ⇄ /th). Thai tool pages are
self-canonical `lang="th"` with no English twin, so no hreflang pair is claimed.

## Keyword clusters (intent map, not volume data)

| Cluster | Core term | Long-tail examples | Page | Intent | Priority |
|---|---|---|---|---|---|
| Escrow | escrow analysis checker | why did my escrow payment go up; escrow shortage vs deficiency; is my escrow increase normal | checker + guide (+scenario guides next) | diagnose a statement | P0 |
| Unemployment | unemployment benefits by state | [state] maximum weekly benefit 2026; how to file unemployment in [state]; how much unemployment will I get | hub + guide → 51 state pages | file / estimate | P0 |
| Materials | material calculator / shopping list | how many concrete bags for fence posts; paint for room walls ceiling two coats; tile boxes with waste | planner + 4 calculators | plan a purchase | P0 |
| Amazon sellers | break-even ACoS calculator | maximum CPC after coupon; promotion profit per unit | promotion calculator | price a promotion | P1 |
| Thai merchant | สร้าง QR พร้อมเพย์ | QR พร้อมเพย์ระบุยอดเงิน; คำนวณ VAT 7% หัก ณ ที่จ่าย 3%; แปลงไร่เป็นตารางเมตร; แปลง พ.ศ. เป็น ค.ศ. | /th/* (4 tools) | complete a task | P1 pilot |

Rule: every long-tail page must carry unique data, a scenario, or a formula —
no numeric-variant mass production (the 205-page lesson).

## Internal linking rules
- Hub → tool → guide → hub closed loop for escrow, unemployment, construction.
- Homepage promotes exactly 4 tools (enforced by `scripts/audit-seo.mjs`).
- Anchor text = target task ("Check an escrow statement"), not "click here"
  and not exact-match stuffing.
- Related-tool modules: same cluster first, cross-cluster second.
- Footer links /th from every page; Thai pages cross-link each other + hub.

## External link plan (white-hat only; nothing published yet — needs owner approval)
- Tool directories: Product Hunt (material planner / excel-to-json angle),
  AlternativeTo, SaaSHub, BetaList-style launch lists.
- Resource pages: personal-finance blogs' escrow/unemployment resource lists;
  DIY/home-improvement resource pages for the material planner.
- Communities (value-first, no spam): r/personalfinance and r/RealEstate
  escrow threads, r/DIY material-planning threads, Thai freelancer/SME groups
  for the /th tools. Draft posts to be prepared and approved before posting.
- Digital PR asset idea: "maximum weekly unemployment benefit by state" table
  with official sources — citable by journalists and benefit guides.
- Prohibited: bought links, PBNs, comment spam, link exchanges at scale.

## Measurement
- After merge + deploy: resubmit `/sitemap.xml` in GSC, record date, compare
  equivalent periods. Watch /convert/ impressions before any noindex/delete.
- Thai pilot: 90-day impression check; expand only clusters with real queries.

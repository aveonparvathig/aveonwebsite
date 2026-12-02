# Implementation Roadmap (Dec 2026 – Nov 2027)

Each task: **who** does it (Owner = Ranjith / Aveon team; Claude = a Claude session on the website), what it
unblocks, and how we'll know it failed. Already done before this plan: technical fixes, CWV pass, 5 comparison
pages, G2 listing cleanup, campus-ERP retargeting and title trims (1 Dec).

## Phase 1 — Foundation & quick wins (weeks 1–4: Dec 2026)

| # | Task | Who | Unblocks | Failure check |
|---|---|---|---|---|
| 1.1 | Send review requests to 15 happy client contacts (G2 link first, then Google review link) | Owner | AI mentions, review markup later | <5 reviews by 31 Dec |
| 1.2 | Finish G2 setup: upload 4–6 product screenshots, confirm category case 00670613 approved | Owner + Claude | G2 category pages | G2 still shows only "School Management" |
| 1.3 | Claim/complete free listings: Capterra (already 4/5 done in myG2), SourceForge, GoodFirms, SoftwareSuggest, Techjockey | Owner (Claude can fill forms with approval) | List placements | Fewer than 4 live profiles |
| 1.4 | Add DMARC record at GoDaddy (`_dmarc` TXT, p=none) | Owner | Email trust, audit item | Record missing on lookup |
| 1.5 | Expand fees-management and online-examination pages | Claude | Pillar 1 | Still <600 words |
| 1.6 | Name an author for guides (person + 3-line bio + LinkedIn) | Owner → Claude | E-E-A-T | Guides still "Aveon Editorial Team" |
| 1.7 | Decide: Rajasthan client? ("erp rajasthan university" 62 impressions) | Owner | Possible state page | — |
| 1.8 | Set GA4 key events (form_submit, whatsapp/call tap) | Owner | Lead KPI | No key events in GA4 |

**Phase 1 KPI:** non-brand clicks ≥ 20/month; ≥5 reviews; 4 directory profiles live.

## Phase 2 — Expansion (weeks 5–12: Jan – Feb 2027)

| # | Task | Who | Unblocks | Failure check |
|---|---|---|---|---|
| 2.1 | Pricing guide page + refreshed buyer's guide PDF | Claude (owner confirms models) | Bottom-funnel traffic, leads | No impressions after 6 weeks |
| 2.2 | Accreditation hub page + internal links from all guides | Claude | Topic authority | Hub not indexed in 2 weeks |
| 2.3 | Admissions guide (Feb, before admission season) | Claude + expert review | Seasonal demand | — |
| 2.4 | Pitch Aveon to 10 "best college ERP India" list owners (Techjockey, GeekChamp, SoftwareSuggest editors, education blogs) | Owner (Claude drafts pitches) | AI visibility | 0 placements by end Feb |
| 2.5 | Turn on "Powered by Aveon" link on client portals **that pass the security checker** | Owner + Claude | Referring domains | Any portal fails `scripts/portal-check.mjs` |
| 2.6 | GBP: weekly photos/posts, reply to every review | Owner | Local pack | Review count flat |
| 2.7 | Monthly Search Console review (titles/CTR on pages ranking 3–10) | Claude | Pillar 1 | — |

**Phase 2 KPI (Mar 2027):** 60 non-brand clicks/month, 10 reviews, 15 referring domains, "campus erp" on the
product page at position ≤4.

## Phase 3 — Scale (weeks 13–24: Mar – May 2027)

| # | Task | Who | Unblocks |
|---|---|---|---|
| 3.1 | Accreditation how-tos (CO-PO, AQAR, NIRF) + glossary | Claude + expert | Pillar 2, AI quotes |
| 3.2 | First 2 case studies (client consent, real numbers) | Owner gets consent → Claude writes | Proof, links |
| 3.3 | Education-media outreach: guest articles on IQAC/NAAC topics for education portals; university/college event sponsorship links | Owner | Referring domains |
| 3.4 | Add AggregateRating to product pages **once ≥10 genuine reviews** exist on a third-party site | Claude | Rich results |
| 3.5 | AI visibility check: ask ChatGPT, Copilot, Gemini, Perplexity "best college ERP software India" monthly; log results | Claude | GEO KPI |
| 3.6 | INP below 150 ms (currently 190): trim homepage JS (carousels, chat widget load timing) | Claude | CWV safety margin |
| 3.7 | Decide on autonomous-college page from Search Console demand | Claude + Owner | — |

**Phase 3 KPI (Jun 2027):** 200 non-brand clicks/month, 10 organic leads/month, 35 referring domains,
Aveon named by at least 2 AI assistants.

## Phase 4 — Authority (months 7–12: Jun – Nov 2027)

| # | Task | Who |
|---|---|---|
| 4.1 | Original research piece from anonymised, aggregated install data (link magnet) | Owner approves data → Claude |
| 4.2 | Speak/exhibit at 2 education events (AICTE/NAAC workshops, state college associations) → event-page links | Owner |
| 4.3 | Wikidata entry + Crunchbase profile with consistent facts | Owner (Claude drafts) |
| 4.4 | Expand case studies to 5; add school-segment proof | Owner + Claude |
| 4.5 | Quarterly competitor + comparison refresh | Claude |
| 4.6 | Year-end audit and plan for 2028 | Claude |

**Phase 4 KPI (Dec 2027):** 600 non-brand clicks/month, 25 organic leads/month, 70 referring domains,
25+ reviews, top 3 for "college erp" and "campus erp".

## Dependencies (what blocks what)
- Reviews (1.1) → AggregateRating (3.4) → richer product results.
- Reviews + listings (1.3, 2.4) → AI assistants naming Aveon (3.5).
- Named author (1.6) → stronger E-E-A-T on every guide (Phase 2–3 content).
- Client consent → case studies (3.2) → outreach material (3.3, 4.2).
- Portal security fix → "Powered by Aveon" links (2.5).

## Monthly owner checklist (≈3 hours)
1. Ask 4 clients for a review (G2 → Google).
2. Approve/answer Claude's content questions (facts, screenshots, consent).
3. One listing or list-owner pitch.
4. Reply to GBP reviews; one GBP post.
5. Read the monthly Search Console summary (Claude prepares).

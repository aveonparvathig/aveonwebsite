# Site Structure & Internal Linking Plan

Current site: 66 indexed URLs. Principle: **one page per search intent**, each mapped to one primary
keyword, every content page linking up to a money page. New pages only where there is demand (Search Console
impressions or a clear competitor SERP) **and** real Aveon substance.

## 1. URL hierarchy (current ✅, planned 🆕, conditional ⏸)

```
/                                   Campus ERP & LMS (brand + "campus erp")
├── /products                       Education ERP software hub
│   ├── /college-erp ✅             PRIMARY: college erp, campus erp, college management software
│   ├── /university-erp ✅          university erp, university management system
│   ├── /school-erp ✅              school erp, school management software
│   ├── /coe ✅                     examination management system, COE software
│   ├── /online-examination ✅      online examination software  (expand: thin)
│   ├── /fees-management ✅         fee management software for colleges  (expand: thin)
│   ├── /lms-ai-chatbot ✅          LMS for colleges, AI chatbot  (expand: thin)
│   ├── /hrm-payroll ✅  /library-management ✅  /hostel-mess ✅  /inventory-management ✅
│   ├── /canteen-management ✅  /grievance-management ✅
│   └── /iqac-naac-nba ✅           accreditation software hub  (expand: thin)
│       ├── /naac ✅  /nba ✅  /nirf ✅  /aicte ✅  /iqac ✅  /unsdg ✅
├── /solutions
│   ├── /college-erp-tamil-nadu ✅  /college-erp-karnataka ✅   (new state ONLY with a real client)
│   ├── /coimbatore ✅  /by-state ✅  /multi-campus-management ✅  /student-retention-prediction ✅
│   ├── /autonomous-colleges 🆕⏸    if "autonomous college erp" shows impressions by Mar 2027
│   └── /engineering-colleges 🆕⏸   if client mix supports it (needs named engineering clients)
├── /comparisons ✅ (hub)
│   └── /aveon-vs-{mastersoft,camu,academia-erp,universityerp,proctur} ✅
│       └── more vs pages 🆕⏸       Linways, Edumerge, Fedena — only on owner approval
├── /resources
│   ├── /college-erp-buyers-guide ✅
│   ├── /accreditation 🆕           hub page linking every NAAC/NBA/NIRF/OBE/AICTE guide + product page
│   ├── /erp-pricing-guide 🆕       "college erp price in india" (models, 5-year cost, no invented numbers)
│   └── /glossary 🆕                CBCS, CO-PO, AQAR, SSR, DVV, APAAR, ABC… short answer-first entries
├── /case-studies 🆕⏸               only with client consent (2–3 to start)
├── /blog ✅                        informational guides (see content calendar)
├── /services ✅ (custom software, mobile apps, offshore, OMS, WMS, AI automation) — secondary business
├── /pricing ✅  /contact ✅  /about ✅  /about/team ✅  /careers ✅  /partners ✅  /academy ✅
└── /get-started/* (ad landing pages; keep out of the content plan)
```

Rules (quality gates): no city/state pages without a real client; any location-style page needs 60%+
unique content; stop and justify at 30+ location pages (we have 2).

## 2. Keyword → page map (avoid two pages competing)

| Primary keyword | Owner page | Must NOT target it |
|---|---|---|
| college erp / college erp software / campus erp | /products/college-erp | blog/what-is-campus-erp (now informational) |
| campus management system | / (homepage) + /products/college-erp | blog posts |
| university erp / management system | /products/university-erp | |
| school erp / school management software | /products/school-erp | |
| examination management system, COE | /products/coe | /products/online-examination |
| online examination software | /products/online-examination | /products/coe |
| NAAC software | /products/iqac-naac-nba/naac | blog/naac-accreditation-checklist (how-to) |
| NAAC accreditation process / checklist | /blog/naac-accreditation-checklist | product page |
| NBA software / SAR | /products/iqac-naac-nba/nba | blog/nba-accreditation-guide (how-to) |
| ERP in college meaning / what is campus ERP | /blog/what-is-campus-erp | product page |
| college erp coimbatore | /solutions/coimbatore | |
| college erp tamil nadu | /solutions/college-erp-tamil-nadu | |
| aveon vs X | /comparisons/aveon-vs-x | |

## 3. Internal linking plan
1. **Every blog guide → its product page** in the first 150 words and in the closing CTA (anchor = the
   product keyword, e.g. "NAAC accreditation software").
2. **Product pages → 2–3 supporting guides** ("Learn how NAAC AQAR works") — builds the topic cluster.
3. **Accreditation hub** (/resources/accreditation) links every accreditation guide and product sub-page;
   each of those links back to the hub.
4. **Homepage**: keep "campus ERP software for colleges" and "university ERP" links (added 1 Dec).
5. **Comparisons hub** linked from /pricing, college/university/school product pages, footer, llms.txt (done).
6. **Footer**: product, comparisons, buyer's guide, Coimbatore, team (done).
7. Quarterly orphan check: every sitemap URL must have ≥3 internal links in.

## 4. Schema per page type
| Page type | Schema |
|---|---|
| Homepage / About | Organization (sameAs: LinkedIn, X, Instagram, Facebook, G2), LocalBusiness for Coimbatore |
| Product pages | SoftwareApplication + Breadcrumb (no AggregateRating until real reviews) |
| Guides / blog | Article (author: named person once available) + Breadcrumb |
| Comparisons | WebPage about two SoftwareApplications + Breadcrumb |
| Glossary | DefinedTermSet / DefinedTerm |
| Case studies | Article + about Organization (client) |
FAQ blocks may stay on pages for readers, but FAQPage no longer earns a Google rich result (retired May 2026).

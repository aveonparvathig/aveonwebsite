# Google Ads Starter Kit — Aveon Campus ERP

**Created:** 5 Nov 2026 · **Owner:** [U]ser runs the account; [C]laude supplied this pack
**Goal:** Buy high-intent "college ERP software" demand *now*, while organic/backlink work (3–6 mo) matures.
**Budget:** ₹25,000–50,000 / month (≈ ₹800–1,600 / day)
**Primary conversion:** Demo / chatbot lead (already instrumented — see "Conversion setup" below)
**Where leads land:** `/get-started` (distraction-free LP, no nav) for most ad groups.

> This is the near-term revenue track from the growth plan. It pairs with the Phase 1 site work
> (lead persistence, conversion tags) that shipped on `main` (commit ec01460).

---

## 1. Why paid, why now

Search Console shows ~7 non-brand buyer clicks/month — new-customer demand barely reaches the site,
and the SEO fix is months out and gated on backlinks. Google Search ads put Aveon in front of people
who are *searching to buy* a college ERP today. Keep spend tight and intent-locked; this is lead-gen,
not awareness.

---

## 2. Account structure

One **Search** campaign, India geo, four ad groups by intent:

| Ad group | Intent | Landing page |
|---|---|---|
| A — College ERP (core) | "college erp software", "college management software" | `/get-started` |
| B — University / Campus | "university erp", "campus management system" | `/get-started` |
| C — Regional (TN / Coimbatore / KA) | localized buyer searches | `/solutions/college-erp-tamil-nadu`, `/solutions/coimbatore`, `/solutions/college-erp-karnataka` |
| D — Pricing intent | "college erp price/cost" | `/pricing` |
| E — Admissions | "admission management software" | `/products/college-erp` |
| F — Fees | "fee management software", "online fee collection software" | `/products/fees-management` |
| N — NAAC | "naac software", "iqac software" | `/products/iqac-naac-nba/naac` |

Start with **A and D only** if budget is at the ₹25k end (highest intent, best CPL); add B and C as budget allows.

> **11 Nov 2026 launch set (user's keyword themes):** A (college ERP + college management), B (campus
> management), E (admissions), F (fees), N (NAAC) in one Search campaign at ~₹1,000/day. Five ad groups on
> that budget is thin: if clicks are scarce in week 1, pause E first (the most student-heavy theme).
> **Never add the bare themes as broad match** — "admission", "fee collection" and "NAAC" on their own match
> students checking admission dates, paying fees and looking up a college's grade. Always use the buyer
> wording below ("…software", "…system") in phrase or exact match.
>
> **Campaign goal:** set the campaign to **campaign-specific goals → Submit lead form only**. The account
> defaults also include Page view, Engagement and Get directions as primary actions; left on "account
> goals", bidding would treat a page view as a conversion.
>
> **Do not reuse the three old Smart campaigns** in the account ("College ERP System", "Online Examination
> software", "Simplify Hostel Management"). Smart campaigns have no match types or proper negatives.

### As built in the account — 10 Nov 2026

Campaign **"Search - Campus ERP - India"** (ID 24457638856) exists in account 206-043-2215 and is **Paused**.

| Setting | Value in the account |
|---|---|
| Type / goal | Search · Leads · campaign-specific goal *Submit lead forms* only |
| Networks | Google Search only (Search partners and Display off) |
| Location | India, *Presence* only |
| Languages | All languages (the new campaign flow has no language picker; keywords are English) |
| Budget / bidding | ₹1,000/day · Maximise clicks with a **₹70 max CPC limit** |
| Dates / schedule | Starts 11 Nov 2026 · Mon–Sat 08:30–18:30 (Saturday ends 13:30 since 13 Nov 2026) |
| AI Max, broad match, auto-created assets | All off |
| Ad groups | A - College ERP (8 kw) · B - Campus Management (8) · E - Admissions (6) · F - Fees (5) · N - NAAC (6) — 33 keywords, exact/phrase only, one RSA each |
| Negatives | The 50 terms in section 3, campaign level |

Differences from the copy in this kit, and why:
- **Bidding is Maximise clicks + ₹70 cap, not Manual CPC.** The campaign wizard no longer offers Manual CPC; the
  cap gives the same spend control. Switch to Manual CPC under Settings → Bidding if you prefer.
- **"NBA" is not in any ad text** (e.g. "NAAC & NBA Ready ERP" became "NAAC Ready College ERP"). The wizard
  flagged the first ad with no reason given; "NBA" is also a heavily protected sports trademark, so it was
  removed as a precaution. This was not proven to be the cause — re-add it to one ad later and watch the status.
- **"~30 days" became "about 30 days" and the "—" dash was removed** (non-standard symbols are a common
  reason for ad disapproval).
- **The three unconfirmed feature headlines are not live**: "Auto Receipts & Reminders", "Merit Lists in One
  Click", "Criterion-Wise Data Capture" (and "merit lists" in the admissions description). Add them once
  confirmed the product does them.
- Ad group B also carries the phrase keywords "campus management system" and "campus management software".

**Ad group H - Hostel, added 11 Nov 2026 at the owner's request** (lands on `/products/hostel-mess`):
```
[hostel management system]    "hostel management system"
[hostel management]           [hostel management software]
"hostel management software"
```
Headlines: Hostel Management System · Hostel Management Software · Hostel & Mess Management · Room & Bed
Allocation · Biometric Hostel Attendance · Leave & Gate Pass Tracking · Mess Billing & Menus · Built for
College Hostels · Trusted by 200+ Institutions · Book a Free Demo · Aveon Campus ERP.
Descriptions: "Rooms, beds, attendance, leave, gate passes and complaints on one platform. Free demo." ·
"Hostel applications, allocation and biometric attendance, plus full mess operations." · "Part of Aveon
Campus ERP, trusted by 200+ institutions. Book a walkthrough." (Features taken from the site's Hostel & Mess
product entry.)

**School searches are kept, by the owner's decision (11 Nov 2026)** — and since 12 Nov they have their own
ad group. Do **not** add `school` as a campaign-level negative.

### Changes made 12 Nov 2026, after the day-one analysis

Day one (11 Nov, ~12:00–16:10): 207 impressions, 23 clicks, ₹56 average CPC, ₹1,286 spend, 0 leads. Of the
click spend with a visible search term, 55% went to college/campus buyers, 28% to likely students and
fee-payers ("student erp" ×3 on `[college erp software]`, "coffee app for fee collection"), 17% to school
searches landing on a college page. Best keywords by intent and cost: `[college erp]` and
`[college management system]`. NAAC and Admissions keywords had no impressions yet.

1. **Twelve more campaign-level negatives** (62 in total): `[student erp]`, `portal`, `payer`, `coffee`,
   `means`, and the vendor/institution names `edumitra`, `edusys`, `genesis`, `tachy`, `mudu`, `vidyalaya`,
   `alameen`.
2. **Max CPC limit lowered from ₹70 to ₹50.** Clicks were available at ₹44–46 while the average was ₹56.
   Raise it again if impressions fall sharply.
3. **Ad group S - School ERP** (lands on `/products/school-erp`):
   ```
   [school erp software]          "school erp software"
   [school management software]   "school management software"
   [school management system]     "school management system"
   [school erp]
   ```
   Headlines: School ERP Software · School Management Software · School Management System · One Platform for
   Your School · Admissions, Fees & Exams · Attendance & Report Cards · Parent Portal & Communication ·
   Transport & Library Modules · Trusted by 200+ Institutions · Book a Free Demo · Aveon School ERP.
   Descriptions: "Admissions, academics, attendance, exams, fees and transport on one platform. Free demo." ·
   "One student record from admission to next year. Report cards, fees and parent portal." · "Part of Aveon
   Campus ERP, trusted by 200+ institutions. Book a walkthrough."
4. **`school` and `schools` added as ad-group negatives on A - College ERP and B - Campus Management**, so
   school searches are served by the school ad instead of a college ad.

Still open from the analysis: tighten the Fees keywords, add headlines to the NAAC ad (strength "Poor"),
count calls and WhatsApp taps as conversions, and review mobile vs computer after about 100 clicks.

### Changes made 13 Nov 2026, after three days

Three days (11–13 Nov, the 13th partial): 1,134 impressions, 119 clicks, ₹26 average CPC, ₹3,131 spend
(₹3,695 with GST), **1 lead** — recorded on 13 Nov from `[school management system]`. By ad group:
S - School ERP 54 clicks / ₹1,007 / 1 lead · H - Hostel 25 / ₹501 · B - Campus Management 20 / ₹683 ·
A - College ERP 18 / ₹828 · F - Fees 2 / ₹112 · N - NAAC and E - Admissions no clicks.

Auction insights (data from 11 Nov only): Aveon was at the top of the page 79% of the time and in first
position 55%, ahead of every competitor (Inkwelly, Bloombyte, Edrix, eduerp.ai, Academia: 0–26% first
position). Impression share was 15%. The loss was after the click, not in the auction:

- 81 of 119 clicks landed on product pages that had no enquiry form (School, Hostel, Fees).
- `"education erp software"` took 12 clicks and ₹290 with no lead, mostly portal and competitor-name
  searches (hitam erp, camu erp, erp jct, vidyacube, eduerp).
- After day one, College ERP got only 20–37 impressions a day: Maximise clicks spends the shared budget
  on the cheapest clicks, which are school and hostel searches at about ₹19.

What was changed (owner approved "apply fixes"):

1. **Every ad now lands on a page with the form.** New pages reuse the `/get-started` layout with the
   headline, proof points and the form's product matched to the ad. Final URLs changed in place; the ad
   text and display paths are unchanged.

   | Ad group | Final URL before | Final URL now |
   |---|---|---|
   | S - School ERP | `/products/school-erp` | `/get-started/school-erp` |
   | H - Hostel | `/products/hostel-mess` | `/get-started/hostel-mess` |
   | F - Fees | `/products/fees-management` | `/get-started/fees-management` |

   A and B already land on `/get-started`. E - Admissions and N - NAAC still land on product pages; they
   have had no clicks. To add a page for another ad, add an entry to `components/landing/variants.ts`.
2. **Shorter form on the landing pages.** Name, contact number and institute are required; the product is
   preselected from the page; work email and city are optional. A lead without an email gets no auto-reply,
   so call it back. The forms on `/contact` and `/pricing` still require every field.
3. **Fixed Call / WhatsApp / Book demo bar** on phones and small tablets, on all four landing pages.
4. **Eight more campaign-level negatives** (70 at campaign level): `hitam`, `camu`, `jct`, `vidyacube`,
   `eduerp`, `goschool`, `"click 2 my school"`, `"click to my school"`.
5. **`"education erp software"` changed from phrase to exact match** in B - Campus Management.

Not done, waiting on the owner: the College ERP / School & Hostel campaign split (needs a pasted copy of
the campaign), a stronger offer than "free demo" (which of no setup fee, free data migration, on-site
training or a "starts at" price are true), and a *Contact* conversion action so calls and WhatsApp taps are
counted. Judge the new pages after about 100 clicks: the target is 3 to 5 leads per 100 clicks.

### Changes made 13 Nov 2026 (evening), owner said "apply fixes 1–3"

Why: on 13 Nov alone, S - School ERP took 418 impressions / 41 clicks / ₹769 while A - College ERP got
30 impressions / 1 click. Maximise clicks on a shared budget was starving the college keywords.

1. **Campaign split.** The campaign was copied (Edit → Copy/Paste, EU political ads answered "No").
   | Campaign | ID | Budget | Max CPC cap | Ad groups enabled | Ad groups paused |
   |---|---|---|---|---|---|
   | Search - College & University ERP - India (the original, renamed) | 24457638856 | ₹600/day | ₹65 | A, B, E, N | S, H, F |
   | Search - School, Hostel & Fees - India (the copy) | 24457300776 | ₹400/day | ₹50 | S, H, F | A, B, E, N |
   Total stays ₹1,000/day. Both keep the 70 campaign negatives, the schedule and the sitelinks/callouts.
   The copy's ads went through review again ("Pending" at 18:25) and its bid strategy restarts learning;
   the original keeps its history. Paused ad groups are kept, not removed, so the split can be undone.
2. **Calls and WhatsApp taps now count.** New conversion action **"Call or WhatsApp tap"** (Contact goal,
   website, manual code, count One, value ₹50, primary; label `O6O3CN-v5bcdEO64j9oB`). The site already
   fires it on any `tel:` or `wa.me` tap (`components/analytics/LeadSignals.tsx`); the label now defaults
   in `lib/analytics-conversions.ts`. Both campaigns' goals are now *Contacts + Submit lead forms*.
   Enhanced conversions was left **off** (turning it on accepts Google's data-processing terms — owner's call).
   **Call asset** added at account level: 087540 06483 (shows only within the Mon–Sat 08:30–18:30 schedule).
3. **Offer.** The owner confirmed two claims as true: an itemised quote within one working day of the
   scoping call, and free on-campus training. Added at account level as callouts *Itemised Quote in 24 Hrs*
   and *Free On-Campus Training*, and as campaign-level headline assets *Itemised Quote in 24 Hours* and
   *Free On-Campus Training* on both campaigns (headline assets avoid editing the RSAs and losing their
   stats). "Free data migration" and "No setup fee" were **not** confirmed — do not use them.

Check after ~4 days: College campaign impressions per day (was 20–37), cost per lead per campaign, and
whether contact taps are real enquiries (if WhatsApp taps rarely become conversations, lower the value or
make the action secondary).

**Assets added 11 Nov 2026 (campaign level):**

| Sitelink | Description lines | Lands on |
|---|---|---|
| All ERP Products | Admissions, exams, fees and more · Fourteen modules on one platform | `/products` |
| How ERP Pricing Works | Per-student or per-module pricing · Get a transparent, itemised quote | `/pricing` |
| Compare College ERPs | See how Aveon compares · Side-by-side ERP comparisons | `/comparisons` |
| Coimbatore ERP Team | Coimbatore based since 2012 · Trusted by 200+ institutions | `/solutions/coimbatore` |
| ERP Buyer's Guide | 7 questions to ask every vendor · Free checklist and cost guide | `/resources/college-erp-buyers-guide` |
| Tamil Nadu College ERP | Built for Tamil Nadu colleges · Affiliated or autonomous | `/solutions/college-erp-tamil-nadu` |

Callouts: 200+ Institutions · 1M+ Students · NAAC Reporting Built In · Go Live in About 30 Days ·
One Login, 14 Modules · Coimbatore Based. ("NAAC & NBA Ready", "~30-Day Go-Live" and "Cloud or On-Premise"
from section 4 were reworded or left out for the same reasons as the ad copy above.)

**Not done yet:** structured snippets and the call asset (section 4); the bid cap has not been checked against
Keyword Planner's top-of-page range; ad group C (regional), D (pricing) and the brand campaign are not built.

**Settings:** Search Network only (no Display/Search Partners at launch) · Location: India (Tamil Nadu + Karnataka boosted, or start TN-only) — under *Location options* choose **"Presence: people in or regularly in your targeted locations"**, not the default "Presence or interest" (the default also shows ads to people outside India who merely search about India) · Language: English + Tamil · Bidding: **Maximise Conversions** once ~15–20 conversions exist; until then **Manual CPC** with a ₹40–70 cap to control spend · Ad schedule: Mon–Sat 8:30–18:30 IST weighted (office hours = faster callback).

### Day and hour analysis — 13 Nov 2026

Owner's question: pause on weekends, change the hours, or lower the weekend budget?

**Days so far** (both campaigns share Mon–Sat 08:30–18:30; Sunday is off):

| Day | Impr. | Clicks | Cost | Avg. CPC | Leads |
|---|---|---|---|---|---|
| Wed 11 Nov | 207 | 23 | ₹1,286.02 | ₹55.91 | 0 |
| Thu 12 Nov | 540 | 56 | ₹1,074.13 | ₹19.18 | 0 |
| Fri 13 Nov | 612 | 60 | ₹1,142.13 | ₹19.04 | 1 |

Wednesday ran only about two hours (funds arrived 11:45, old ₹70 cap). No Monday, Tuesday or Saturday has
run yet, so the ads cannot rank the days.

**Hours, Thursday + Friday** (the two full days):

| Hour | Impr. | Clicks | CTR | Cost | Avg. CPC |
|---|---|---|---|---|---|
| 08:30–09:00 | 53 | 11 | 20.8% | ₹193 | ₹17.55 |
| 09:00 | 68 | 6 | 8.8% | ₹112 | ₹18.70 |
| 10:00 | 104 | 12 | 11.5% | ₹217 | ₹18.09 (the one lead) |
| 11:00 | 146 | 14 | 9.6% | ₹291 | ₹20.75 |
| 12:00 | 156 | 16 | 10.3% | ₹326 | ₹20.38 |
| 13:00 | 154 | 16 | 10.4% | ₹311 | ₹19.45 |
| 14:00 | 134 | 13 | 9.7% | ₹252 | ₹19.37 |
| 15:00 | 111 | 7 | 6.3% | ₹122 | ₹17.44 |
| 16:00 | 150 | 16 | 10.7% | ₹310 | ₹19.37 |
| 17:00 | 64 | 4 | 6.3% | ₹65 | ₹16.30 |
| 18:00–18:30 | 12 | 1 | 8.3% | ₹17 | ₹17.03 |

Cost per click is flat (₹16–21), so no hour is worth cutting. Busiest block 11:00–14:00; little traffic
after 17:00 but it costs about ₹40 a day. Read it again in Campaigns → Segment → Time → *Hour of the day*
(set Segment back to *None* afterwards).

**Weekend demand, organic proxy** (Search Console, India, 11 Aug – 10 Nov 2026, queries containing
erp / software / management system; impressions per day): Mon 43.9 · Tue 36.2 · Wed 38.6 · Thu 31.6 ·
Fri 25.5 · **Sat 18.3** (52% of the weekday average of 35.2) · Sun 22.5. Monday and Tuesday are the
strongest days and the ads have not run on either yet.

**Budget pacing rule (Google, since 1 June 2026):** a campaign paces toward **30.4 × its daily budget per
month whatever days the ad schedule switches off**, with at most 2 × the daily budget on one day
([help page](https://support.google.com/google-ads/answer/16913225)). So ₹600 + ₹400 a day means about
₹30,400 a month of ads (₹35,900 with GST) with or without Saturdays. This is why Thursday and Friday ran
over ₹1,000. **Switching off a day, or shortening one, does not save money; it moves the same money to
the remaining days.** Only a lower daily budget reduces the monthly spend.

**Recommendation:** Mon–Fri 08:30–18:30 unchanged; Sunday stays off (office closed); Saturday as a half
day, 08:30–13:30, so less of the month's money goes into the day with half the demand. Review on
Mon 30 Nov after three Saturdays: pause Saturday if it has 40+ clicks and no lead, call or WhatsApp tap
while weekdays produce leads; make it a full day again if its cost per lead matches weekdays. Hour-level
bid adjustments wait for 15+ leads.

**Status, 13 Nov evening: applied.** The owner confirmed the Saturday half day after being told it will
not lower the monthly bill. Both campaigns now run **Mon–Fri 08:30–18:30, Saturday 08:30–13:30, Sunday
off** (checked in each campaign's Ad schedule table after saving). First Saturday is 14 Nov.

### Changes made 16 Nov 2026

**Results so far (11–16 Nov, to 14:37 on the 16th):** 1,954 impressions, 221 clicks, ₹5,647.38 of ads
(₹6,664 with GST), 2 form enquiries (0.9 per 100 clicks; target 3–5). The second enquiry came on 16 Nov
from the search "college management software" on the College ERP ad group. After the split, College ERP
clicks cost about ₹25 (₹46 before).

- **14 Nov (first Saturday, half day):** 122 impressions, 25 clicks, ₹730.54, no enquiry. The prepay
  balance ran out that day, so it is not a clean test of the Saturday schedule.
- **16 Nov:** ads did not serve until about 11:15, when a ₹5,000 UPI payment was credited. Google then
  spent ₹1,385 by 14:37; after days without balance it catches up, up to twice the daily budget.
- **Seven negative keywords added to both campaigns** (owner approved, 81 campaign negatives each):
  `mastersofterp`, `cimsstudent`, `esim` (broad); `"educational management information system"`,
  `"au erp"`, `"hume mchenry"`, `"attendance check"` (phrase). They came from six junk search terms that
  cost about ₹197 on 16 Nov: competitor and college portal logins, the government EMIS portal, a student
  attendance check.
- **Two more negatives the same afternoon** (owner approved, 83 campaign negatives each): `entab` (broad,
  a competitor's product) and `"my school erp"` (phrase, a school's own ERP login).
- **First phone or WhatsApp tap recorded** (15:19 check): the *Call or WhatsApp tap* conversion fired on
  the School ERP ad from the search "school management software". Day to 15:19: 63 clicks, ₹1,556.59,
  one form enquiry and one tap.
- **Login and vendor-name leak in the College campaign** (16:19 check, full search-term list read for the
  first time): about 21 of its 40 clicks that day, roughly ₹545 of ₹1,021, were searches for another
  college's ERP login or another vendor's product ("zeal erp", "niu erp", "erp invertis", "icampus erp",
  "erp schoollog" and similar). **Thirteen more negatives added to both campaigns** (owner approved, 96
  campaign negatives each): `zeal`, `invertis`, `niu`, `uuerp`, `smartprof`, `eduplus`, `icampus`,
  `schoollog`, `ordinal`, `valai`, `mponline` (broad); `"campus one"`, `"students erp"` (phrase).
  Names will keep appearing, so the open job is to find which keyword matches "name + erp" searches and
  tighten it. Read every page of the search terms report, not only the first.
- **Cause found and fixed (evening):** with the Keyword column on the search terms report, the leak was
  the **phrase-match keywords**. Google treats "any name + erp" as a close variant of a phrase such as
  "campus erp software". That day phrase keywords took 31 clicks (₹779) of which 23 were junk (74%);
  exact keywords took 8 clicks with 1 junk. Both enquiries so far came from a search typed exactly like
  a keyword. Change made in the College campaign only (owner approved):
  - Added as exact match: `[college management software]`, `[erp for colleges]`, `[college erp india]`
    (ad group A); `[campus erp software]`, `[campus management software]` (ad group B).
  - Paused (not removed, history kept): the phrase versions of those five, plus
    `"campus management system"` and `"college erp software"`, whose exact twins already existed.
  - Left running: `"university management software"` and `"higher education erp"` (phrase, clean so far),
    all exact keywords, the Admissions and NAAC ad groups, the whole School campaign.
  - Done by *Edit → Change match types* with **"Keep original keywords and create duplicate keywords"**
    ticked, then *Edit → Pause*. The plain match-type change removes the old keyword; the dialog also
    defaults to Broad match, so set Exact before applying.
  - Expect fewer College clicks at a higher cost per click. **Review Thu 19 Nov:** keep if junk is under
    10% and enquiries continue; if clicks fall below about 8 a day, add exact keywords from the clean
    searches seen (`[university management system]`, `[college management]`,
    `[institute management system]`, `[erp for college management]`).
- **Budget rule changed to a hard cap (17:40, owner's instruction "daily ₹1,000 + GST, follow strictly;
  no Sunday; weekly max ₹7,000").** The day had reached ₹1,892 because Google treats a daily budget as an
  average and may spend up to twice it. Budgets are now **College ₹300 a day + School ₹200 a day = ₹500**,
  so the most Google can spend in one day is ₹1,000 and in a Mon–Sat week ₹6,000. A normal day should
  spend about ₹500–600; the month paces to about ₹15,200 of ads (₹17,900 with GST), half of before.
  Do not raise the budgets above ₹500 in total without the owner's yes. Sunday was already off.
- **Website:** from 16 Nov every Book a Demo and Contact button on the main site opens the enquiry form
  in a popup on the same page (`components/forms/LeadDialogHost.tsx`). The ad landing pages under
  `/get-started` are unchanged; they already show the form at the top.

### Changes made 18 Nov 2026

**Results first.** 17 Nov was the first full day under the hard cap and the exact keywords: 380 impressions,
32 clicks, ₹644.09, one Call or WhatsApp tap, no junk in the 23 clicks whose search term Google shows.
18 Nov to 17:12: 31 clicks, ₹578.21, no enquiry; 4 of 25 visible clicks were other products' or colleges'
names, all through the phrase keywords still running ("university management software" in ad group B,
"school management system/software" in S). The owner chose not to change those yet.

**Why few enquiries (11–17 Nov: 275 clicks, ₹6,769, 4 enquiries).** Phones took 207 clicks and ₹5,005 for
1 enquiry; computers 67 clicks and ₹1,742 for 3. Hostel keywords in both campaigns took 64 clicks and
₹1,413 for none. Google Analytics counted 179 visits for the 275 clicks and 76 engaged ones; the form
itself records no errors. On a phone the landing-page form sits below the pitch. Proposed and not yet
approved: form first on phones; pause `[hostel management]`.

**Google's Recommendations page (score 73.6%), read 18 Nov.** Auto-apply is off; keep it off.
- Worth doing: add funds; improve the ads below "Good"; add image assets; add a business logo.
- Wait: *Maximise conversions* (removes the click caps; too few enquiries to learn from) and
  *dynamic images*.
- Do not apply: the spend increase ("55 clicks for ₹919"), **Remove redundant keywords** (it deletes the
  exact keywords and keeps the phrase ones, undoing the 16 Nov fix), Search partners, Display Expansion,
  Customer Match.

**Ad text added, 18 Nov at 18:35, owner approved ("Yes, add the text").** Edited in place after the
schedule ended; Google reviewed each save at once and found no policy issues. Every ad now has 15
headlines. Nothing was removed or reworded.

| Ad group | Was | Added | Strength after |
|---|---|---|---|
| A - College ERP | 12 headlines, 4 descriptions | College Management System · College Management Software · ERP for Colleges in India | Average → Excellent |
| E - Admissions | 10 headlines, 3 descriptions | College Admission Software · College Admission System · Online Admissions for Colleges · Admission Automation Software · Free Admission Software Demo; description "See your admission process on Aveon in a free 30-minute demo. Itemised quote in 24 hours." | Average → Excellent |
| N - NAAC | 10 headlines, 3 descriptions | NAAC Software for Colleges · NAAC SSR Software · AQAR Software for IQAC · IQAC Software for Colleges · NAAC Documentation Software; description "One system for IQAC records, SSR and AQAR data. Free demo and free on-campus training." | Poor → Excellent in the editor (list showed "Pending" just after saving) |

How: Ads → hover the ad → pencil, or open
`/aw/ads/edit/search?campaignId=<campaign>&adId=<ad>&adGroupIdForAd=<ad group>`. A new empty headline field
appears as each one is filled. Focus the field, confirm it has focus, then type.

**Images and logo: prepared, not uploaded.** Ten product-screen images (square 1200×1200 and landscape
1200×628) and a square logo are in `ad-assets/`; details in `AD_IMPROVEMENTS_DRAFT_2026-11-18.md`. Google
asks the advertiser to confirm ownership of the image rights at upload, so that step is the owner's.

### Changes made 19 Nov 2026

- **Thursday review of the phrase-to-exact change (16 Nov): keep it.** Over 17–18 Nov, 4 of 48 visible
  clicks were junk (8%, under the 10% line), against 74% on the phrase keywords before. The College
  campaign got 18 clicks on 18 Nov, above the 8-a-day floor. Enquiries are thin: one Call or WhatsApp tap
  on 17 Nov, none on 18 Nov.
- **Twenty-one name negatives added to both campaigns** (owner approved the combined list, 117 campaign
  negatives each, checked in each campaign's list after saving): `cyborg`, `giet`, `jusklik`, `fedena`,
  `deskrocket`, `digivarsity`, `edumarshal`, `orataro`, `proschool360`, `iimt`, `qualcampus`, `uucms`,
  `educhanger`, `eskooly` (broad); `"manage academy"`, `"skool 360"`, `"school canvas"`,
  `"academia serosoft"`, `"kl erp"`, `"preksha cloud"`, `"sjc erp"` (phrase). The list shown to the owner
  had 22 names; `schoollog` was already a negative since 16 Nov. The first four cost clicks on 18 Nov;
  the rest had only been shown. "kl" and "sjc" are kept as "name + erp" because the bare letters are too
  short to block safely.
- **Nine more name negatives at about 10:50, both campaigns** (owner approved, 126 campaign negatives
  each, checked in each list after saving): `linways`, `lnct`, `myclasscampus`, `shikshaware` (broad);
  `"klu erp"`, `"ifw campus"`, `"violet sync"`, `"school ology"`, `"study base"` (phrase). "linways erp"
  cost one click (₹22.39) that morning; the rest had only been shown. All of the day's name searches in
  the College campaign came through two phrase keywords in B - Campus Management:
  "university management software" and "higher education erp". Both are still phrase match.
- The three ads edited on 18 Nov are approved and rated Excellent. The five exact keywords added on
  16 Nov are all Eligible.
- **Day's result, 19 Nov (read 19:35):** 506 impressions, 36 clicks, ₹646.25, **3 enquiries** (1 form,
  2 Call or WhatsApp taps), all from the School, Hostel & Fees campaign (276 impressions, 17 clicks,
  ₹246.96). College & University ERP: 230 impressions, 19 clicks, ₹399.29, no enquiry. Junk at 14:11 was
  1 of 16 visible clicks. Week Mon–Thu ₹3,819.95 of ₹7,000. Prepay balance ₹497.73 at 19:35.

### State on 30 Nov 2026 (read 10:18) — ads are off, balance ₹0.00

- **The prepay balance ran out on about Fri 20 Nov and was not topped up** (last payment still 15 Nov,
  ₹5,000). 20–21 Nov spent about ₹419; the whole week 23–29 Nov had 34 impressions, 2 clicks, ₹25.56.
  On 30 Nov: 0 impressions. Billing shows "Funds exhausted"; November net cost ₹10,000.00 with GST.
- Nothing else has moved: budgets ₹300 + ₹200, the three Smart campaigns paused, all seven live ads
  Eligible. Both campaigns show "Eligible (Limited) — Limited by search volume".
- **Last 30 days (31 Oct–29 Nov), from the account:** 3,907 impressions, 368 clicks, ₹8,497.65,
  7 enquiries, ₹1,213.95 per enquiry. School, Hostel & Fees: 113 clicks, ₹2,242.86, 4 enquiries
  (₹560.72 each). College & University ERP: 255 clicks, ₹6,254.79, 3 enquiries (₹2,084.93 each).
- The days-and-hours review planned for 30 Nov has no new data to use; redo it after about two weeks of
  running ads. The session's hourly checks ended (they last seven days).
- **Why leads are few — 30-day diagnosis (31 Oct–29 Nov, read 30 Nov):**
  - *Device:* phones 272 clicks, ₹6,261.30, 2 enquiries (₹3,131 each); computers 94 clicks, ₹2,198.92,
    5 enquiries (₹440 each). Phones take 74% of the spend.
  - *Ad group:* School ERP 134 clicks, ₹2,478, 5 enquiries; Campus Management 83 clicks, ₹2,148, 1;
    College ERP 70 clicks, ₹2,086, 1; Hostel 73 clicks, ₹1,551, 0.
  - *Landing page:* `/get-started` took 153 clicks and ₹4,233.52, half the spend.
  - *Form funnel (Analytics, Paid Search, 2–29 Nov):* 242 sessions, 103 engaged, 38 form starts,
    3 submitted forms, 5 WhatsApp taps, 0 server errors. Validation errors are not tracked.
  - *Delivery, not verified:* `saveLead` in `lib/leads.ts` always answers "ok", so a visitor sees success
    and Google counts an enquiry even if the notification email did not go out. Analytics counted 47
    submitted demo forms site-wide in those 28 days (27 Direct, 9 Organic, 3 Paid); the owner should
    compare that with the lead emails received.
  - Proposed, not approved: pause the Hostel ad group.
- **Phone-first form built on 30 Nov (owner: "Yes, build it"); live only after a push to `main`.**
  On the `/get-started` ad pages, below the `lg` breakpoint the order is now headline → form → pitch
  (`components/landing/LandingPage.tsx`). Below `sm` the form shows only name, contact number and
  institute; product (preselected), email and city sit behind a "Change product or add email" link
  (`compactOnMobile` on `DemoBookingForm`). Name, phone and institute allow browser autofill on these
  pages. A new Analytics event `form_invalid` (with `invalid_fields`) fires when submit is pressed with a
  field failing validation. Desktop layout and the contact, pricing and popup forms are unchanged.
  Checked locally at 375, 820 and 1280 px wide; no test lead was submitted.
- **Google Recommendations re-read 30 Nov (score 71.2%, auto-apply off, nothing applied).** Worth
  doing: add images (files ready, rights confirmation is the owner's), three more headlines on the
  B - Campus Management ad ("Average", 12 of 15), business logo. Leave: Maximise conversions (7
  enquiries in 30 days is too few), dynamic images, search partners, Customer Match, Google-written
  ads, Display Expansion, Remove redundant keywords. Of the three suggested keywords only
  "admission management system" fits, and as exact match.
  **"Add callouts — missing from 1 campaign" is wrong:** the Assets page shows both Search campaigns
  already carry the same eight callouts (six at campaign level, two at account level) and they are
  serving. Nothing to attach; do not apply that card.
- **Day's result, 30 Nov (read 18:37, schedule off):** 551 impressions, 44 clicks, ₹983.36, no
  enquiry. College & University ERP 196 impressions, 21 clicks, ₹583.46; School, Hostel & Fees 355
  impressions, 23 clicks, ₹399.90 (stopped at its ₹400 limit). A catch-up day after ten days off, as on
  16 Nov; with GST about ₹1,160 left the balance, now ₹3,854.34. Junk at 17:13 was 2 of 36 visible
  clicks. Owner confirmed the budgets stay ₹300 + ₹200. The phone-first form went live at about 15:00,
  so most of these clicks saw the old page.
- **Back on the same morning (read 11:18):** a ₹5,000 UPI payment dated 29 Nov was credited, balance
  ₹4,926.61, about seven days at ₹600 a day plus GST. Ads serving again: 42 impressions, 6 clicks,
  ₹140.98 by 11:18. The three Smart campaigns stayed paused after the top-up. Hourly checks restarted.

### Changes made 1 Dec 2026

Owner said "Yes, make exact" at about 13:35, after the 13:30 check.

- **Why:** by 13:30 the College campaign had 6 clicks and both junk ones (₹45.23, 20% of the day's
  ₹226.24) came through the last two phrase keywords in B - Campus Management: "alpha campus admin
  panel" via "university management software" and "agam educational erp" via "higher education erp".
  The first also matched ncu erp, dmiher erp, erp manav rachna, ct unisys, edu marshall, campus dice
  and eduloom pro without a click. These were that ad group's only two clicks of the day.
- **Done (College campaign, ad group B only):** paused "university management software" and "higher
  education erp" (phrase); added [university management software] and [higher education erp] (exact).
  Both new keywords showed "Pending — Under review" straight after saving, as the five did on 16 Nov.
- **B - Campus Management now:** seven exact keywords enabled ([education erp software], [campus
  management software], [campus management system], [university erp], [campus erp software] and the
  two new ones); five phrase keywords paused. The College campaign has no enabled phrase keyword left
  in ad groups A and B. Admissions (E) and NAAC (N) still have theirs; they have had almost no clicks.
- **Not touched:** bids, budgets (₹300 + ₹200), ads, schedule, negatives, the School campaign.
- **Expect:** fewer clicks in B (it had 2 of the day's 11). Judge by junk share and enquiries, as with
  the 16 Nov change. If B falls silent, add exact keywords from clean searches already seen, with a
  new yes from the owner.
- **Also on 1 Dec:** Google shows "Protect your account from unauthorised activity" at the top of the
  account (owner's step). Monday 30 Nov now reads ₹989.70 in the account (₹983.36 at 18:37 that day).
- **Day's result, Tue 1 Dec (read 18:40, schedule off):** ₹564.29, 28 clicks, 377 impressions, no enquiry.
  College ₹341.60 for 14 clicks (165 impressions, 8.55% CTR, ₹24.40 a click); School ₹222.69 for 14 clicks
  (212 impressions, 6.76%, ₹15.91 a click). Junk was 4 of the 27 clicks read by 17:25 (₹80.45): two in
  College before the 13:35 change, none after it, and "school cloud pro com" twice in School. Monday and
  Tuesday together: about 73 clicks, no enquiry. Balance still shows ₹3,839.63.
- **Analytics check on the form (read 19:00 on 1 Dec, owner said "Yes, check"):** 30 Nov to 1 Dec, all
  channels: 139 sessions, 12 form starts, 2 failed submits, **0 valid submits**. Paid Search: 37 sessions
  (Monday 26, Tuesday 11 with the day still processing) for 73 ad clicks; 7 form starts (all Monday),
  1 failed submit, 0 valid submits, 0 phone taps. Baseline 16 to 28 Nov: Paid Search 133 sessions,
  24 form starts, 4 `form_submit` events; all channels 949 sessions, 149 starts, 44 `form_submit` events
  (a successful demo form sends two, and our own tests may be in there).
  - The one `demo_request` in the period was a demo-button click by a referral visitor, not a lead:
    `trackCTAClick(…, "demo")` sends the same event name. Count leads in Analytics by `form_submit`.
  - Local test at phone width (375 px, request blocked, nothing sent): name and phone filled with
    institute empty gives one error on Institute and `form_invalid` with `invalid_fields=institute`;
    with all three filled, `form_submit` fires and the request is made. The phone form works.
  - Reading: the form is not broken. Ad visitors start it (Monday 27% of sessions, 18% before) and stop
    before pressing the button. Two days is too few to call it worse than before: at the old rate 37
    paid sessions would give about one submission. `invalid_fields` is not a registered custom
    dimension, so Analytics cannot yet show which field failed.
  - Open: only 26 of Monday's 45 ad clicks appear as Paid Search sessions.
  - **Registered 1 Dec, about 19:15 (owner said "Yes, register it"):** custom dimension "Invalid fields"
    (event scope, parameter `invalid_fields`) in the Aveon Infotech Website property. It fills from
    events received after that time; the two failed submits before it stay blank. Read it in the
    Events report by adding "Invalid fields" as a secondary dimension, usually from the next day.
- **Re-read Wed 2 Dec, 10:45:** Tuesday 1 Dec final in Analytics: 78 sessions, 8 form starts, no failed
  submit, and **one demo form submitted successfully** (2 `form_submit`, no `form_error`) by a visitor
  from the "AI Assistant" channel, not from an ad. Paid Search on Tuesday: 17 sessions for 28 ad clicks,
  0 form starts. No `form_invalid` since the dimension was registered, so "Invalid fields" is still empty.
  Ads on 2 Dec by 10:45: ₹61.80, 4 clicks (all School, 66 impressions); College 24 impressions, 0 clicks.

### Changes made 2 Dec 2026

Owner said "Yes, make exact" at about 14:10, after the 14:05 check.

- **Why:** by 14:05 the School campaign had 11 clicks (₹153.28) and three of the nine visible ones came
  through two phrase keywords in S - School ERP: "bhc erp" (₹12.78, a college's ERP login) and "aveon erp"
  (₹13.45, our own name) via "school erp software"; "big brand school erp" (₹13.18) via "school management
  system". On 1 Dec "school management system" also let in "school cloud pro com" twice (₹35.22).
- **Done (School campaign, ad group S only, about 14:15):** paused "school management system" and
  "school erp software" (phrase). Nothing was added: the exact copies [school management system],
  [school erp software], [school management software] and [school erp] were already there and stay enabled.
- **S - School ERP now:** four exact keywords enabled; two phrase paused; the phrase keyword "school
  management software" is still enabled (it was not part of the yes and has not leaked so far).
- **Not touched:** bids, budgets (₹300 + ₹200), ads, schedule, negatives, Hostel and Fees ad groups, the
  College campaign. The School campaign still has 45 keywords.
- **Expect:** fewer School ERP clicks; buyer variants such as "school erp in india" may stop matching.
- **College on 2 Dec (first full day after the 1 Dec change):** quiet until 11:25 (33 impressions,
  1 click), then 108 impressions and 6 clicks by 14:05, every visible search through an exact keyword and
  none a name or login search.
- **Day's result, Wed 2 Dec (read 08:20 on 3 Dec):** ₹575.16, 30 clicks, 385 impressions, **1 form lead**
  (conversion action Demo/Lead, value 50). College ₹348.13 for 14 clicks (203 impressions); School ₹227.03
  for 16 clicks (182 impressions). Ad groups: College ERP 12 clicks ₹298.62, School ERP 10 clicks ₹134.97
  (the lead), Hostel 6 clicks ₹92.06, Campus Management 2 clicks ₹49.51. Week Mon to Wed: ₹2,129.15.
- **The lead's search:** "best school management software in india", one click for ₹12.80, matched by the
  phrase keyword "school management system" in S - School ERP. That is one of the two keywords paused at
  about 14:15 the same afternoon, minutes after this click. The same keyword also brought "big brand
  school erp" and, on 1 Dec, "school cloud pro com" twice. Whether to turn it back on (with name
  negatives) is the owner's call; asked on 3 Dec.
- **3 Dec 08:20:** balance ₹2,495.08 and Google now shows "Funds running low".

### Changes made 3 Dec 2026

Owner said "Yes, turn it on" at about 09:00, after seeing where Wednesday's lead came from.

- **Done (School campaign only, about 09:10):**
  - Re-enabled the phrase keyword "school management system" in S - School ERP (status Eligible).
  - Added seven campaign-level negatives, phrase match: "school cloud pro", "big brand", "bhc", "accsoft",
    "edutinker", "moccb", "schoolio". The School campaign's negatives went from 126 to 133.
- **Left as it was:** "school erp software" (phrase) stays paused; its clicks were "bhc erp" and "aveon
  erp". Bids, budgets (₹300 + ₹200), ads, schedule and the College campaign are untouched. The College
  campaign's negatives were not changed (still 126).
- **S - School ERP now:** four exact keywords and two phrase keywords enabled ("school management system",
  "school management software"); one phrase keyword paused ("school erp software").
- **Also on 3 Dec, about 09:45 (owner said "yes, add attendance negative"):** added "attendance" (phrase,
  campaign level) to the School campaign; negatives now 134. Reason: "online attendance for students" took
  a ₹14.43 click at 09:30 through "school management software" (phrase), and "student attendance app",
  "smart attendance in school" and "emis attendance" had shown earlier in the week. Cost: a buyer search
  such as "school attendance management software" is blocked too.
- **Day so far, Thu 3 Dec (read 17:25):** ₹513.29, 27 clicks, 316 impressions, no lead. College ₹301.01
  for 12 clicks, all visible ones buyer searches through exact keywords. School ₹212.28 for 15 clicks;
  of the 10 listed, 3 were junk (₹43.62): "online attendance for students" (before the negative),
  "erpschoollog" and "tripura school management system", the last two through the re-enabled phrase
  keyword "school management system". Balance ₹1,930.06.
- **Also on 3 Dec, about 17:40 (owner said "Yes, add them"):** added "erpschoollog" and "tripura" (phrase,
  campaign level) to the School campaign; negatives now 136. "schoollog" was already there as a broad
  negative, which does not block the one-word form "erpschoollog", so it was not added again.
- **Day's result, Thu 3 Dec (read 10:25 on 4 Dec):** ₹551.63, 29 clicks, 325 impressions, **1 lead**
  (value 50, the Demo/Lead value; not segmented by conversion action this time). College ₹325.75 for
  13 clicks (137 impressions) with the lead; School ₹225.88 for 16 clicks (188 impressions). The lead's
  search was "academic erp" (2 clicks, ₹54.05), matched as a close variant of the exact keyword
  [college erp software] in A - College ERP. Week Mon to Thu: ₹2,680.78 and 2 form leads.
- **Fri 4 Dec (read 16:00):** ₹479.00, 26 clicks, 265 impressions, **1 Demo/Lead form lead** (confirmed by
  segmenting on conversion action). The lead's search was "school erp software", one click for ₹12.27
  through the exact keyword [school erp software] in S - School ERP. College ₹256.28 for 10 clicks, School
  ₹222.72 for 16 clicks; no clear junk click among the 25 listed. Week Mon to Fri 16:00: ₹3,159.78 and
  3 form leads. Balance ₹1,362.20.
- **Slip during that check:** while setting Segment back to None, the page shifted after the button's
  position was read and the click opened the inline budget editor of the paused "Online Examination
  software" campaign (₹65.00). It was cancelled without saving and all five budgets were re-read
  unchanged. Before clicking a toolbar button from a position read off the page, confirm with
  `document.elementFromPoint` that the button is still under that point, and do not scroll in between.
- **Lesson:** in the School campaign phrase match brings leads as well as name searches, so block names
  with negatives there rather than pausing the keyword. Check the Conversions column in the search terms
  report before pausing any keyword.

### Plan: software development campaign (4 Dec 2026, NOT built)

Owner asked on 4 Dec to add software development keywords and said "Yes, plan it". Nothing below exists
in the account yet. Building the page, creating the campaign and moving budget each need a yes.

**Decision: a third Search campaign, not keywords inside the ERP campaigns.** The ERP ads and landing
pages offer a free ERP demo to colleges and schools; a business looking for a software vendor needs its
own ad and page, and its clicks should not draw on the ERP budgets.

**Keyword Planner figures (India, all languages, Google search, read 4 Dec):**

| Keyword | Searches a month | Top-of-page bid, low to high |
|---|---|---|
| software development company in coimbatore | 390 | ₹17 to ₹44 |
| mobile app development company in coimbatore | 390 | ₹31 to ₹88 |
| app development company in coimbatore | 140 | ₹23 to ₹88 |
| software company in coimbatore | 3,600 | ₹20 to ₹90 |
| software development company in chennai | 590 | ₹29 to ₹205 |
| custom software development company | 2,900 | ₹43 to ₹163 |
| custom software development services | 1,900 | ₹52 to ₹238 |
| software development company | 6,600 | ₹41 to ₹154 |
| mobile app development company | 9,900 | ₹69 to ₹290 |
| web application development company | 390 | ₹54 to ₹203 |
| erp software development company | 720 | ₹34 to ₹423 |
| warehouse management software | 4,400 | ₹25 to ₹110 |
| order management software | 1,300 | ₹53 to ₹208 |
| business process automation software | 590 | ₹47 to ₹232 |
| hire dedicated developers | 720 | ₹106 to ₹1,091 |
| software development (bare term) | 12,100 | ₹35 to ₹167 |

"offshore software development company" (170) and "software development company in tamil nadu" had no
bid data. The lookup left a draft keyword plan in Keyword Planner (plan 1447857425); it is not a campaign.

**Phase 1 (launch): Coimbatore-named searches only.**

- Campaign "Search - Software Development - Coimbatore", Search network only, location India (the city in
  the keyword does the targeting), same schedule as the ERP campaigns, Maximise clicks with a ₹45 cap.
- Ad group D - Software Development, exact match: [software development company in coimbatore],
  [software development companies in coimbatore], [custom software development company in coimbatore],
  [software development services in coimbatore].
- Ad group M - Mobile Apps, exact match: [mobile app development company in coimbatore],
  [app development company in coimbatore], [mobile app developers in coimbatore].
- About 920 searches a month across the three measured keywords, so expect one or two clicks a working
  day and ₹40 to ₹60 of spend. ₹100 a day would not be used.
- **Budget (owner's rule: total stays ₹500):** proposed College ₹250, School ₹200, Software ₹50. School ERP
  is left alone because it produced two of the week's three leads. Worst case is still 2 × ₹500 = ₹1,000.
- Held back: [software company in coimbatore] (3,600 a month, but many of those searchers want a job or a
  list of employers). Add it only after the negatives below have proved themselves.

**Negatives from day one (campaign level, phrase):** job, jobs, career, careers, vacancy, hiring, fresher,
freshers, internship, intern, salary, walk in, interview, course, courses, training, institute, class,
classes, tutorial, free, download, list, top 10, reviews, glassdoor, naukri, linkedin, address, phone number,
contact number.

**Ad text (draft, check lengths in the editor; claims only from the site):**

- Headlines: Software Company in Coimbatore · Custom Software Development · Mobile App Development ·
  Web, Mobile & SaaS Apps · Built Around Your Business · From Requirement to Go-Live · Free Project
  Consultation · Talk to Our Team · Aveon Infotech, Coimbatore · Coimbatore Based Since 2012.
- Descriptions: "Custom web, mobile and SaaS applications built around how your business works." ·
  "Coimbatore development centre serving clients across India. Request a free consultation." ·
  "From requirement study to go-live with one team. Tell us what you need built."
- The founding year is 2012 (`siteConfig.stats.foundedYear`, owner's decision of 4 Nov 2026; an earlier
  draft of this plan said 2010, which was dropped). To confirm with the owner before use: that the first
  consultation is free (the service page already offers "a Free Consultation"). No client counts, prices
  or delivery times: none is confirmed for software projects.

**Landing page (must exist before any ad runs):** a new page such as `/get-started/software`, with a short
project enquiry form (name, phone, company; email and "what do you need built" optional). The existing
`/get-started` layout and demo form are ERP-specific (product list, modules, on-campus training), so this
is a new variant plus a new form, sending the lead through `saveLead()` and firing the existing Demo/Lead
conversion so Google Ads counts it. The service pages `/services/custom-software-development` and
`/services/mobile-app-development` send visitors to `/contact`, which is too long a path for ad traffic.

**Phase 2 (only if phase 1 brings enquiries):** a Tamil Nadu-only campaign for [custom software development
company] and [custom software development services], and a product-style ad group for [warehouse management
software] and [order management software]. Their bids start near or above ₹45, so they need a higher cap
and a budget decision.

**How to judge it:** four weeks or about 40 clicks. Keep it if it brings at least two real project
enquiries; otherwise pause it and return the ₹50 to College.

**Order of work:** (1) owner tops up; (2) build and deploy the landing page and form; (3) create the
campaign paused, owner reviews; (4) move ₹50 from College and enable; (5) add it to the hourly check.

**Budget request, 4 Dec about 18:10 (open, nothing changed):** the owner asked for the software campaign at
₹200 a day, so 300 + 200 + 200 = ₹700 a day. The sum is right, but it does not fit the owner's own rule of
16 Nov: Google may spend twice a daily budget, so ₹700 of budgets means up to ₹1,400 in a day (₹1,652 with
GST), above the ₹1,000 ceiling. Asked the owner to choose: raise the ceiling to ₹1,400, or keep ₹1,000 and
fit the software campaign inside ₹500. Also noted: the launch keywords can use only about ₹40 to ₹60 a
day, so ₹200 needs the broader keywords and a higher click cap; the balance (₹1,245.51) covers about a
day and a half; and the campaign wizard has a declaration step only the owner can answer.

**Owner's decision, 4 Dec about 18:20: "Keep ₹1,000 ceiling".** The three campaigns must total ₹500 a day.
The split is still open: recommended College ₹250, School ₹200, Software ₹50 (School untouched, software
sized to what its keywords can use); the alternative shown to the owner was ₹200 / ₹150 / ₹150.

**Owner's decision, 4 Dec about 18:30: "No - software campaign allocate - 200".** With the ₹1,000 ceiling
kept, College and School must share ₹300 once the software campaign is switched on. Default proposed to
the owner: ₹150 each. Their budgets were NOT changed on 4 Dec (still ₹300 and ₹200).

**Owner's instruction, 4 Dec about 18:50: "college - 300, School - 200 and software development - 200".**
That is how the three budgets already stand in the account, so nothing was changed. It totals ₹700 a
day, which supersedes the "Keep ₹1,000 ceiling" answer given about 40 minutes earlier: with ₹700 of
budgets Google may spend up to ₹1,400 in a day (₹1,652 with GST). The owner was told this again and asked
for an explicit go-ahead to switch the software campaign on; until that yes it stays paused. A normal
day should come to about ₹650 to ₹800.

**Owner, 4 Dec about 19:00, on seeing the ₹1,400 figure: "no my daily ceiling is 1000.00 only."** The
₹1,000 ceiling stands. The owner wants both ₹300 / ₹200 / ₹200 and a ₹1,000 day; budgets alone cannot
give that, because Google may spend twice a daily budget. Two ways were offered: (A) the same proportions
inside ₹500 (₹215 / ₹143 / ₹142), or (B) keep ₹300 / ₹200 / ₹200 and add an hourly automated rule that
pauses each campaign for the rest of the day at a spend limit (about ₹360 / ₹240 / ₹240, which with an
hour's lag keeps the day at about ₹1,000) and switches them back on the next morning. No choice yet;
the software campaign stays paused and no budget or rule was changed.

**Daily stop added, 4 Dec 2026 about 18:50 to 19:10 (owner said "Yes, add the stop"):** two automated
rules under Tools → Bulk actions → Rules, both enabled.

- **"Daily cap - pause at spend limit (hourly)"**, rule ID 62930735. Runs every hour on today's cost and
  has three actions: pause College when cost is above ₹360, pause School above ₹240, pause Software above
  ₹240 (₹840 in all, leaving room for about an hour's spend before the pause lands). Checked by opening
  the saved rule ("Hourly using data from today") and by its Preview at 18:58, which said no campaign
  would change, correct for that day's costs of ₹335 and ₹209. The rules list sometimes prints "Using data
  from all time" for this rule; that is a display quirk, the saved setting is today.
- **"Daily cap - switch campaigns back on (morning)"**, rule ID 63014487. Runs daily between 07:00 and
  08:00 and enables College and School only.
- Both email the account owner only when they change something or fail.
- **Software campaign still PAUSED.** Switching it on was blocked as needing the owner's explicit
  go-ahead, so it was also taken out of the morning rule (otherwise the rule would have switched it on
  at 07:00). On the owner's yes: enable campaign 24595520765 and add it back to rule 63014487.
- **Owner, 4 Dec about 19:15: "Keep it paused".** The software campaign stays paused until the owner
  says to switch it on; do not raise it again unprompted.
- **Effect while only two campaigns run:** College and School now stop at about ₹360 and ₹240, so a day
  tops out near ₹600 to ₹700 instead of ₹1,000.
- Slip while building the first rule: typing into the "Add condition" box fired Google Ads keyboard
  shortcuts and left the form; nothing in the account changed (all six campaigns re-read unchanged) and the
  rule was rebuilt by picking the condition from the menu.
- If one of the three is ever paused by hand and should stay off, remove it from rule 63014487.

**More keywords, stage 1, Sat 5 Dec 2026 about 15:00 to 15:40 (owner approved the three-stage plan; the
campaign stays PAUSED, budget ₹200 and the ₹45 cap unchanged):**

The owner asked for eleven themes (mobile app, warehouse, order management, POS, logistics, college
software, school software, ERP, digital transformation, e-commerce, website development) and said he
wants enquiries for business ERP, websites and e-commerce, POS and digital transformation. Plan agreed:
stage 1 now on the existing page, stage 2 (warehouse, order management) after two landing pages exist,
stage 3 (websites and e-commerce, digital transformation, POS) after pages and facts from the owner.
College software and school software stay in the two ERP campaigns.

- **"Ad group 1" renamed D - Software Development**, plus one keyword: [logistics software development
  company] (320 searches a month). It now holds five exact keywords.
- **New ad group M - Mobile Apps:** [mobile app development company in coimbatore] (390), [app
  development company in coimbatore] (140), [app developers in coimbatore] (70), [mobile app developers
  in coimbatore] (20).
- **New ad group R - ERP Development:** [erp software development company] (720), [custom erp software
  development] (110), [erp software company in coimbatore] (90), [erp software developers] (70).
- **13 keywords in all, every one exact match**, all to `/get-started/software`.
- **16 more campaign negatives (phrase), 47 in all:** tally, sap, oracle, zoho, odoo, open source, source
  code, github, pdf, ppt, project, what is, meaning, full form, login, excel.
- **Ad M** headlines: Mobile App Development · App Developers in Coimbatore · Android & iOS App
  Development · Mobile App Company Coimbatore · Native & Cross-Platform Apps · Works With Your Systems ·
  Free Project Consultation · Talk to Our Team · Aveon Infotech, Coimbatore · Coimbatore Based Since
  2012 · From Requirement to Go-Live · Built Around Your Business. Descriptions: "Native and
  cross-platform apps for Android and iOS, built for your business." · "Apps built to work with your
  existing systems and data. Request a free consultation." · "Coimbatore development centre serving
  clients across India. Talk to our team." · "From requirement study to go-live with one team. Tell us
  what you need built."
- **Ad R** headlines: ERP Software Development · ERP Company in Coimbatore · Custom ERP Software · ERP
  Built for Your Business · ERP Software Developers · 200+ Institutions Run on Ours · Works With Your
  Systems · Free Project Consultation · Talk to Our Team · Aveon Infotech, Coimbatore · Coimbatore
  Based Since 2012 · From Requirement to Go-Live. Descriptions: "Custom ERP software built around how
  your organisation works, from study to go-live." · "Our ERP runs 200+ institutions. We build custom
  ERP for your business too." · "Coimbatore development centre serving clients across India. Request a
  free consultation." · "ERP that works with your existing systems and data. Tell us what you need
  built."
- **Google pre-fills the new ad group form.** It put ten broad keywords in the keyword box and 15
  headlines and 4 descriptions of its own in the ad ("Top App Development Company", "Dedicated Offshore
  Teams", "Premium App Software" and so on), and it re-fills the keyword box a few seconds after the page
  opens. All of it was replaced before saving; nothing of Google's wording was saved. When adding an ad
  group: wait for the pre-fill, clear the keyword box, overwrite every headline and description.
- **Read back after saving:** three ad groups, 13 exact keywords in the right groups, three ads (D "Good",
  M and R still "Pending" strength; Google reported no policy issues on save), 47 negatives. Campaigns
  list: Software ₹200 Paused, School ₹200 and College ₹300 running, three Smart campaigns paused, account
  total ₹500 a day. The two daily-stop rules were not opened or changed.
- **How to judge once it is switched on:** about 40 clicks or two weeks per stage; keep an ad group that
  brings a real enquiry, pause one that takes 15 or more clicks with none.

**Stage 2 landing pages built, Sat 5 Dec 2026 (in the working tree; not live until committed and
pushed; no ad group points at them yet):**

- `/get-started/software/warehouse`, "Warehouse management software for receiving, storage, picking &
  dispatch", for a future ad group W - Warehouse ([warehouse management software], [warehouse management
  system], [wms software]).
- `/get-started/software/order-management`, "Order management software for every order, from capture to
  delivery", for a future ad group O - Order Management ([order management system], [order management
  software]).
- Same layout and form as `/get-started/software`, both noindex. The copy is in
  `components/landing/softwareVariants.ts` and repeats the two service pages. Left out on purpose: the
  figures in `lib/data/warehouse-faqs.ts` and `order-management-faqs.ts` (prices, weeks to implement, ROI and
  savings percentages, ISO 27001, 99.9% uptime), which the owner has not confirmed.
- The enquiry now carries which page it came from, so the lead email subject reads "Project enquiry:
  warehouse management software" or "order management software".
- Checked: type-check, lint and production build pass; both pages at 375 px and desktop width with no
  sideways scroll; an empty company gives one error and sends nothing; a complete form sends one request
  with `service: "warehouse"` (request intercepted, no lead created); `/get-started`,
  `/get-started/school-erp` and `/get-started/software` unchanged; unknown paths give 404.
- A new page for stage 3 is one more entry in `softwareServiceVariants`.

**Day's result, Sat 5 Dec (read 14:40, schedule off; the 13:40 read was ₹422.77 and 22 clicks before
one late-reported College click):** ₹453.17, 23 clicks, 280 impressions, no lead.
College ₹234.63 for 8 clicks (127 impressions, ₹29.33 a click), all listed ones buyer searches. School ₹218.54 for
15 clicks (153 impressions), 8 of them hostel searches (₹116.14); it passed its ₹200 budget by 10:50 and
Google showed it no more that day, so the ₹240 stop never fired. One clear junk click: "one school suite"
(₹14.59, via the phrase keyword "school management system"). Both daily-stop rules ran (07:02 and
hourly) and paused nothing. Balance ₹5,632.39.

**Week of 30 Nov to 5 Dec 2026:** ₹3,677.80 before GST (₹989.70, ₹564.29, ₹575.16, ₹551.63, ₹543.85,
₹453.17), 3 Demo/Lead form leads, about ₹1,226 a lead, inside the ₹7,000 weekly limit. Leads: Wed School
"best school management software in india" (₹12.80 click), Thu College "academic erp", Fri School "school
erp software" (₹12.27 click). No Call or WhatsApp conversions. School ended every weekday between ₹209
and ₹228, held by its ₹200 budget.

**Day's result, Fri 4 Dec (read 18:40, schedule off):** ₹543.85, 28 clicks, 357 impressions, 1 Demo/Lead
form lead. College ₹335.27 for 13 clicks (215 impressions); School ₹208.58 for 15 clicks (142 impressions)
with the lead. Week Mon to Fri: ₹3,224.63 and 3 form leads. **Balance ₹6,225.82: a top-up of about ₹5,000
arrived between 17:25 and 18:40.**

**Campaign created 4 Dec 2026, about 18:10 to 18:35, and left PAUSED:**

- "Search - Software Development - Coimbatore", campaign ID **24595520765**, budget ₹200.00/day, status
  Paused, start date 7 Dec 2026. Account total of active budgets is still ₹500/day.
- Settings: Search campaign created "without guidance"; bidding Maximise clicks with a ₹45 maximum CPC
  limit; networks Google Search only (search partners and Display unticked); location India, "Presence"
  (people in or regularly in India); AI Max off; Google's AI keyword and asset generation skipped.
- Ad schedule: Mon to Fri 08:30 to 18:30, Saturday 08:30 to 13:30, no Sunday.
- One ad group, still named "Ad group 1", with four exact keywords: [software development company in
  coimbatore], [software development companies in coimbatore], [custom software development company in
  coimbatore], [software development services in coimbatore].
- One responsive search ad to `https://www.aveoninfotech.com/get-started/software` with the 12 headlines
  and 4 descriptions listed below; Google rated it "Good".
- 31 campaign-level phrase negatives: job, jobs, career, careers, vacancy, hiring, fresher, freshers,
  internship, intern, salary, walk in, interview, course, courses, training, institute, class, classes,
  tutorial, free, download, list, top 10, reviews, glassdoor, naukri, linkedin, address, phone number,
  contact number.
- Google pre-selected its own recommended budget of ₹1,536.34/day on the budget step; changed to a custom
  ₹200.00 before publishing. Its estimate at ₹200 was 147 clicks and ₹1,400 a week.
- **Slip, corrected:** on the settings page the wizard scrolled itself to the "EU political ads" question
  and a click meant for a network tick box selected "Yes" there. The page was reloaded before anything was
  saved, which cleared it (both options unselected). After the location was set to India only, Google no
  longer showed that question, so nobody answered it. For the rest of the setup every control was focused
  and checked from the page first and then operated with the keyboard.
- **Not done yet:** the second ad group for mobile apps ([mobile app development company in coimbatore],
  [app development company in coimbatore], [mobile app developers in coimbatore]); renaming "Ad group 1";
  the held-back keyword [software company in coimbatore]; adding the campaign to the hourly check.
- **To go live (each needs the owner's yes):** top-up; lower College and School so the three total ₹500;
  then switch the campaign on. It cannot run before its start date of 7 Dec.

**Ad text used (lengths checked 4 Dec: headlines 30 or under, descriptions 90 or under):**

- Final URL: `https://www.aveoninfotech.com/get-started/software`
- Headlines: Software Company in Coimbatore (30) · Software Development Company (28) · Custom Software
  Development (27) · Mobile App Development (22) · App Development in Coimbatore (29) · Web, Mobile & SaaS
  Apps (23) · Built Around Your Business (26) · From Requirement to Go-Live (27) · Free Project
  Consultation (25) · Talk to Our Team (16) · Aveon Infotech, Coimbatore (26) · Coimbatore Based Since
  2012 (27).
- Descriptions: "Custom web, mobile and SaaS applications built around how your business works." (78) ·
  "Coimbatore development centre serving clients across India. Request a free consultation." (88) ·
  "From requirement study to go-live with one team. Tell us what you need built." (77) · "Applications
  built to work with your existing systems and data. Talk to our team." (81).

**Landing page built 4 Dec 2026 (owner said "Yes, build page"); deployed 4 Dec 18:04 (commit 3248e31):**

- `/get-started/software` → `app/get-started/software/page.tsx` (noindex) rendering
  `components/landing/SoftwareLandingPage.tsx`. It is a separate component, so the ERP landing pages
  (`LandingPage.tsx`, `variants.ts`, `DemoBookingForm.tsx`) are untouched.
- `components/forms/ProjectEnquiryForm.tsx`: name, contact number and company required; email and "What
  do you need built?" optional and, on phones, behind a link. Events use `form_name: project_enquiry`
  (`form_start` once, `form_submit`, `form_invalid` with `invalid_fields`, `form_error`); a successful send
  fires the existing Google Ads lead conversion.
- `app/api/project-enquiry/route.ts` with `projectEnquirySchema` in `lib/validations.ts`; the lead goes
  through `saveLead()` with subject "[Website] Project enquiry: software development" and source `other`
  (an existing value, so the Office 365 flow needs no change).
- Copy repeats what `/services` and `/services/custom-software-development` already say. Left out on
  purpose: the prices (₹15–25L and up), timelines, ISO 27001 / SOC 2 / 99.9% uptime and 90-day support
  claims that the service page and its FAQ carry; the owner has not confirmed those for ads.
- Tested locally at 375 px and 1280 px with the request blocked: empty company gives one error and
  `form_invalid` with `company`; a complete form fires `form_submit` and makes the POST. The API returns
  422 for an empty body and for a bad phone number. `/get-started`, `/get-started/school-erp` still 200 and
  an unknown path still 404. `tsc`, lint and `npm run build` pass. Not tested: a real submission end to
  end (it would send a real lead email).

**Software campaign switched ON, Mon 7 Dec 2026 about 11:00 (owner: "can we start software development",
after being shown the ₹840 worst-case day and the shorter balance):**

- Campaign 24595520765 enabled from the campaigns table; status "Eligible (Learning), Bid strategy
  learning". Budgets read back unchanged: College ₹300, School ₹200, Software ₹200 (account ₹700/day).
  Smart campaigns still paused.
- Morning rule "Daily cap - switch campaigns back on (morning)" edited to cover all three campaigns
  ("Selected 3 campaigns"). Editing makes a new version: its rule ID is now 62956277 (was 63014754).
  The hourly stop rule 62930735 was not touched (College ₹360, School ₹240, Software ₹240), last run
  10:55 that day; both rules show enabled.
- Worst case per day with the stop: about ₹840 plus up to one hour's overshoot, inside the ₹1,000 ceiling.
- Hourly checks replaced with a three-campaign prompt (session jobs 3dd5e02d weekdays, f4385111 Saturday).
- Balance at 10:46 that day: ₹5,392.32; with three campaigns it lasts to about Sat 12 Dec.
- Judge stage 1 at about 40 clicks or two weeks (around Mon 21 Dec); an ad group with 15+ clicks and no
  enquiry is a candidate to pause.

**First day with three campaigns, Mon 7 Dec 2026 (read 18:20):** College ₹391.30 (11 clicks, paused by the
stop rule at about 14:55), School ₹268.03 (21 clicks, 1 enquiry, paused by the stop rule), Software ₹98.75
(3 clicks, 87 views, still running) = ₹758.08, under the ₹1,000 ceiling. The stop rule worked as designed.

**13 negatives added to the School campaign only, Mon 7 Dec 2026 18:17 (owner: "yes"); 136 → 149,
verified by the table count:** broad `schoolon`, `vmedulife`, `schooltime`, `uolo`, `1schoolerp`, `iscuela`,
`schoolites`, `uab`; phrase "school on", "quick campus", "unite india", "school deeds", "school universe".
All were competitor or app names seen in that day's search terms ("school on" and "uolo manage" had one
click each). College campaign negatives unchanged at 126.

**Mon 7 Dec final figures (read Tue 8 Dec):** College ₹391.30 (11 clicks), School ₹268.03 (21 clicks,
2 enquiries: 1 Demo/Lead form and 1 Call or WhatsApp tap), Software ₹140.92 (4 clicks: M 3, R 1, D 0)
= ₹800.25.

**2 negatives added to the Software campaign only, Tue 8 Dec 2026 about 12:05 (owner: "Yes, block
them"); 47 → 49, verified by the table count:** phrase "it companies" and "it company". That morning
"it companies in coimbatore" and "coimbatore it companies" had taken 6 of the campaign's 11 clicks
(₹97.16), matched as close variants of [software development company in coimbatore]. None of the 13
keywords contains either phrase. Software since 7 Dec at 11:15 on 8 Dec: D 10 clicks, M 3, R 2 = 15
clicks, ₹309.54, no enquiry.

**Tue 8 Dec day totals (read 18:55, schedule off):** College ₹363.31 (13 clicks, paused by the stop
rule), School ₹182.25 (14 clicks), Software ₹292.38 (28 clicks, paused by the stop rule) = ₹837.94,
no enquiry. Week Mon–Tue ₹1,638.19. Balance ₹3,699.33. No "it company" click after the 12:05 block.
Software since 7 Dec: D 27 clicks (8 of them the blocked searches), M 3, R 2 = 32 clicks, ₹433.30, no
enquiry. The software landing page form has still not had a live test enquiry (owner not yet asked
to say yes).

**Live test enquiry on /get-started/software, Wed 9 Dec 2026 morning (owner: "Yes, test it"):** one
submission with name "TEST - Website check", number 0000000000, company "TEST - please ignore", no
email. `/api/project-enquiry` answered 200 `{"ok":true}`, the page showed "Enquiry received", and
`form_start` and `form_submit` (form_name project_enquiry) were sent to GA4. Not confirmed: that the
notification email reached the owner's inbox (owner to check), and the Google Ads `conversion` call
itself (the read was cut off; it is the same lead tag the ERP demo form uses, and a test without an ad
click is not counted in Google Ads anyway).
Owner confirmed the same morning that the notification email arrived ("Yes, it arrived"), so lead
delivery from the software landing page works end to end.

**Wed 9 Dec day totals (read Thu 10 Dec about 10:00):** College ₹364.54 (12 clicks, stopped by the
rule), School ₹249.95 (19 clicks, stopped by the rule, 1 enquiry: a Call or WhatsApp tap), Software
₹225.54 (9 clicks: R 7, D 2, no enquiry) = ₹840.03, 40 clicks. Week Mon–Wed ₹2,478.22. Software since
7 Dec to end of 9 Dec: D 29, M 3, R 9 = 41 clicks, ₹658.84, no enquiry, so the 40-click test is reached.
Balance on Thu 10 Dec 10:00: ₹2,590.64. The morning rule enabled all three campaigns on 10 Dec.

**Owner decision, Thu 10 Dec 2026 about 10:20: ad group D stays on ("Keep it running").** At that point
D had 31 clicks since 7 Dec (21 after leaving out "it company" and "it startup" searches) and no
enquiry; R 9, M 3; campaign 43 clicks, ₹695.10. Nothing was changed in the account.

**2 negatives added to the Software campaign only, Thu 10 Dec 2026 about 10:30 (owner: "Yes, block
them"); 49 → 51:** phrase "startup" and "tech companies". Reason: "coimbatore it startup companies"
took both of D's clicks that morning (₹36.26) and "tech companies in coimbatore" was showing; both are
people looking for a list of companies. None of the 13 keywords contains either phrase.

**Thu 10 Dec 2026, read at 13:46: two things on the Software campaign.**
- First enquiry: 1 "Call or WhatsApp tap" conversion, from the search "software companies in coimbatore"
  (ad group D, keyword [custom software development company in coimbatore]). Software since 7 Dec:
  D 32 clicks (22 clean), M 3, R 9 = 44 clicks, ₹724.46, 1 enquiry.
- Paused by the hourly stop rule 62930735 at 11:55:50 (change history: "Automated rule, 1 campaign
  paused"; rule results: "1 row affected") although the campaign's cost for the day shows only ₹65.62
  against its ₹240 limit (3 clicks, same as at 11:15). The rule's Software action still reads
  "Cost > ₹240.00, Selected 1 campaign". Cause not confirmed: either Google counted clicks at 11:55 that
  it later removed as invalid, or the rule misfired. The 12:55 run made no changes. Not re-enabled;
  the owner was asked. Day at 13:46: College ₹201.89, School ₹141.38, Software ₹65.62 = ₹408.89.
- Re-enabled Thu 10 Dec 2026 about 14:40 on the owner's word ("Yes, switch it on"); status back to
  Eligible, budget ₹200, day cost still ₹65.62. Watch the 14:55 and later rule runs: if the rule pauses
  it again while its day cost is under ₹240, the rule is at fault, not invalid clicks.

**Thu 10 Dec final (read Fri 11 Dec 23:05):** College ₹373.98 (15 clicks, stopped by the rule), School
₹236.86 (18 clicks), Software ₹236.23 (16 clicks, all ad group D) = ₹847.07, 49 clicks. 2 enquiries, both
Software D: 1 Demo/Lead form (search "software development companies in coimbatore") and 1 Call or
WhatsApp tap ("software companies in coimbatore"). The rule did not pause Software again after the
14:40 re-enable, so the 11:55 pause looks like a one-off (clicks later removed), not a broken rule.

**Fri 11 Dec day (read 23:05, schedule off):** College ₹303.07 (12 clicks: A 7, B 3, E 2), School ₹234.87
(18 clicks: H 10, S 8), Software ₹251.01 (19 clicks: D 17, R 2; paused by the rule at 18:55 after passing
₹240) = ₹788.95, 49 clicks, 517 views. 1 enquiry: Call or WhatsApp tap, Software D, search "software
company in coimbatore". Junk: School 1 of 15 visible clicks ("gnanavyuham"), College 0 of 10, Software 0
of 6 visible. Balance ₹777.59, no top-up since 4 Dec.

**Week Mon 7 – Fri 11 Dec:** ₹4,114.24 of ₹7,000, 229 clicks, 6 enquiries (2 forms, 4 taps).
College ₹1,796.20 / 63 clicks / 0 enquiries; School ₹1,171.96 / 90 clicks / 3; Software ₹1,146.08 /
76 clicks / 3 (all D, all on 10–11 Dec after the "it company" and "startup" negatives).
Software since 7 Dec: D 62 clicks / 3 enquiries, R 11 / 0, M 3 / 0.

**Google's Recommendations page read Fri 11 Dec 23:15 (score 72.9%, auto-apply off for all 20 types).**
Declined for now: Maximise conversions and target CPA (would drop the click caps; too few enquiries),
search partners, Display Expansion, remove redundant keywords (would delete exact keywords that bring
clicks), Google's auto-written responsive ads (homepage URL, unconfirmed text), Customer Match,
[online education management system]. Images and logo are the owner's step (rights confirmation).

**Two changes made Fri 11 Dec 2026 about 23:30 (owner: "Yes, add both"):**

- College, ad group E - Admissions: exact keyword **[admission management system]** added (52 → 53
  keywords, under review). Google suggested phrase match; exact was used to keep searches clean.
- Software campaign: it had **no sitelinks at all** (Google's card showed four placeholders). Two added
  at campaign level, both under review:

| Sitelink | Description lines | Lands on |
|---|---|---|
| Mobile App Development | Android, iOS and cross-platform · Request a free consultation | `/services/mobile-app-development` |
| Warehouse Software | Receiving, picking and dispatch · Stock tracked by rack and bin | `/get-started/software/warehouse` |

  Budgets, caps, rules and status were not touched.

**Four more sitelinks added to the Software campaign, Sat 12 Dec 2026 08:49 (owner: "Yes, add four"),
so it now has Google's six.** The two from 11 Dec are already Eligible; these four are under review:

| Sitelink | Description lines | Lands on |
|---|---|---|
| Order Management Software | From order capture to delivery · Track every order on one platform | `/get-started/software/order-management` |
| Custom Software | Web, mobile and SaaS applications · From requirement study to go-live | `/services/custom-software-development` |
| About Aveon Infotech | Coimbatore based since 2012 · Coimbatore development centre | `/about` |
| Contact Our Team | Request a free consultation · Call us or send a message | `/contact` |

  "Call, WhatsApp or send a message" was shortened to "Call us or send a message": the contact page
  itself shows a phone number and a form, not a WhatsApp link.

**2 negatives added to the School campaign only, Sat 12 Dec 2026 about 09:55 (owner: "Yes, block
them"); 149 → 151:** phrase "teleios" and "sikhlo". Both are competitor names that took a click each
that morning ("teleios school management system", "sikhlo school app", ₹28.01 together). At 09:45 the
day stood at ₹176.98, 12 clicks, no enquiry; balance ₹685.42.

**Sat 12 Dec final (read Mon 14 Dec 10:30):** College ₹376.47 (12 clicks), School ₹222.69 (16),
Software ₹74.48 (4) = ₹673.64, 32 clicks, 299 views, no enquiry. Sunday 13 Dec: no ads, ₹0.
**Week Mon 7 – Sat 12 Dec: ₹4,787.88 of ₹7,000, 261 clicks, 6 enquiries (2 forms, 4 taps).**
Software since 7 Dec: D 66 clicks / 3 enquiries, R 11 / 0, M 3 / 0 (80 clicks, ₹1,220.56).

**Mon 14 Dec 10:30: ads not showing, balance ₹0.00 ("Funds exhausted").** All three campaigns are
enabled with budgets ₹300, ₹200, ₹200 and zero views. A ₹5,000 NetBanking payment made on 12 Dec is
shown as "Manual payment pending" ("Allow a few days for payment to be applied"). December net cost
₹8,839.63 against ₹5,000 of payments applied so far.

**Mon 14 Dec 10:35, after the owner said "now I recharged":** Summary shows last payment "13 Dec,
₹5,000.00, Manual payment, UPI: QR code" (Google's billing date), but available funds are still ₹0.00
and the three campaigns still have zero views. Billing activity (`/aw/billing/billingactivity`, reached
from the Billing menu) lists it as "Reference number generated … for ₹5,000.00" with ₹0.00 credited;
on 4 Dec the same line was followed by a second entry carrying the ₹5,000 credit. Also there: GST
estimate for 1–14 Dec −₹1,348.42, which took the running balance from ₹1,348.42 to ₹0.00.

**Mon 14 Dec 10:45: the ₹5,000 UPI payment is credited.** Available funds ₹5,000.00, December
payments ₹10,000.00 (4 Dec and this one). Campaigns enabled at ₹300, ₹200, ₹200; no views reported
yet at 10:45 (ads were off from 08:30 until the credit, about 10:40).

**Mon 14 Dec, final: ₹922.85, 49 clicks, 0 enquiries** (the highest day so far; previous high ₹847.07).
College ₹418.29 / 16 clicks (A 12, E 3, B 1), paused by the hourly rule at about 17:55 above ₹360.
Software ₹303.66 / 17 clicks (all D), paused by the rule at about 14:55 above ₹240. School ₹200.90 / 16
clicks, never reached ₹240. Both paused campaigns ran about ₹60 past their limits before the rule's
next hourly run, which is why the day went above the usual ₹840. Google removed two repeat clicks on
"admission management" (₹42.92 credited back the same afternoon). Search terms clean; one borderline
Software click, "it firms in coimbatore" (₹17.31). Balance at 19:36: ₹3,911.04.

**Tue 15 Dec 09:35: one negative added to College (126 → 127), on the owner's "Yes, block it".**
Phrase `"epravesh"`: the search "epravesh up" (Uttar Pradesh government admission portal) cost one
click, ₹26.46, on the phrase keyword "online admission system for colleges" in ad group E. All three
campaigns were re-enabled by the morning rule; ₹49.43 and 2 clicks at 09:25. Week so far (Mon to
09:25 Tue): ₹972.28 of ₹7,000. Software running note since 7 Dec: D 84 clicks / 3 enquiries, R 11 / 0,
M 3 / 0.
**Wed 16 Dec 2026 about 16:45: two keywords added to the Software campaign, ad group D (owner chose
"Keep India, add both as planned"); 13 → 15 keywords, both "Pending, Under review":** exact
`[software development company]` and phrase `"software development company"`. Reason: the owner searched
"software development company" near the office and Aveon showed nowhere; the campaign had only exact
"...in coimbatore" keywords, so it never bid on that search. Location stays India (owner was told the
phrase also matches "...in Chennai", "...in Bangalore" and similar, and that D already reaches its ₹240
cap most afternoons). Budget ₹200/day, bidding, schedule and the stop rules were not touched. Watch the
search terms for city and "list"/"top" searches from outside Coimbatore over the next two days.

**Finals, Tue 15 – Thu 17 Dec.** Tue: ₹748.06, 55 clicks, 3 enquiries (College 1 tap; Software 2
forms). Wed: ₹972.92, 50 clicks, 1 enquiry (College tap); the highest day so far, ₹27.08 under the
ceiling; College ₹442.60 and School ₹282.03 were stopped by the hourly rule at 15:55, Software
₹248.29 at 18:55. Thu: ₹717.77, 58 clicks, 4 enquiries (Software 1 form + 2 taps, School 1 tap);
School stopped by the rule at ₹273.52. Week Mon–Thu: ₹3,361.60 of ₹7,000. Owner on 16 Dec: the
hourly stop limits stay ₹360 / ₹240 / ₹240 ("No, keep them").

**Fri 18 Dec 09:50: four phrase negatives added to the Software campaign on the owner's "Yes, block
them"; 51 → 55, verified by the table count:** `"apexon"`, `"cognizant"`, `"ltm"`, `"slj infotech"`.
Reason: the new phrase keyword "software development company" showed the ad for other companies'
names ("apexon coimbatore" 4 views, "cognizant near coimbatore tamil nadu", "ltm coimbatore", "slj
infotech coimbatore"); no click was visible, but two Software clicks that morning were hidden.
Software since 7 Dec at 09:40: D 151 clicks / 8 enquiries (4 forms, 4 taps), R 14 / 0, M 6 / 0.
Still open, not answered: School candidates "imrdlms", "imrd lms", "school mdm" (₹41.12 on 17 Dec).

**Fri 18 Dec 16:05: three phrase negatives added on the owner's "Block them", verified by the table
counts.** College 127 → 128: `"accsoft"` (the search "accsoft cdgi" cost one click, ₹20.26, via the
keyword "admission management software": another vendor's login at a college). Software 55 → 57:
`"infognana"`, `"info gana"` (the search "info gana coimbatore" cost one click, ₹6.41: another
company's name). At 16:00 the day stood at ₹636.27, 53 clicks, 0 enquiries (College ₹295.56 / 12,
School ₹145.03 / 11, Software ₹195.68 / 30). Software since 7 Dec: D 179 clicks / 8 enquiries, R 14 /
0, M 6 / 0 (199 clicks, ₹2,481.82). Other company names still showing the Software ad with no click,
not blocked (offered, not answered): cloudseed technologies, dotcod innovation, next logic,
technosoft, aana solutions, altos technologies, jiametric technologies.

**Fri 18 Dec final and Sat 19 Dec.** Friday ended at ₹813.72, 70 clicks, 0 enquiries (College ₹358.60 /
15, School ₹214.76 / 16, Software ₹240.36 / 39). The balance ran out that evening (₹0.04 on Saturday
at 09:55, ads stopped); the owner paid ₹5,000 by UPI on Saturday morning (Google dates it 18 Dec) and
ads resumed by 10:40. Payments so far: November ₹14,723.01, December ₹15,000 (4, 13 and 18 Dec).
Saturday's ads ended at 13:30; as read at 16:10 the day stood at ₹604.65, 44 clicks, 3 enquiries (all
Call or WhatsApp taps by their value of 50: one from S - School ERP, two from A - College ERP):
College ₹89.49 / 4, School ₹246.51 / 17 (paused by the hourly rule), Software ₹268.65 / 23 (paused by
the rule; two clicks posted late). Week Mon 14 to Sat 19 Dec: ₹4,779.97 of ₹7,000. Balance ₹4,337.61.
Software since 7 Dec: D 211 clicks / 8 enquiries, R 14 / 0, M 6 / 0 (231 clicks, ₹2,795.15).

**Sat 19 Dec 13:45: seven phrase negatives added on the owner's "Block them", verified by the table
counts.** School 151 → 155: `"smc"`, `"kidzdestiny"`, `"schoolingen"`, `"ashram"` (five clicks,
₹71.14, all via the keyword "school management system": other schools' or products' names). Software
57 → 59: `"cognithorz"`, `"technosoft"` (the searches "cognithorz ooty" ₹11.42 and "tesco technosoft"
₹7.38: other companies' names). College 128 → 129: `"applicant dashboard"` (one click, ₹25.16, in ad
group E: a portal seeker). Not blocked: "xeas" (one Software click, ₹15.47, not identified).

**Mon 21 Dec: two-week review of the Software campaign (7-20 Dec, 12 ad days), read-only.** Campaign:
2,059 impressions, 230 clicks, ₹2,789.79, 8 enquiries (4 forms, 4 Call or WhatsApp taps by value) =
₹348.72 per enquiry, average click ₹12.13. Same window for the others: School ₹4,330.98 / 310 clicks /
7 taps (₹618.71 each); College ₹6,192.67 / 233 clicks / 5 taps (₹1,238.53 each).
By ad group: D 210 clicks, ₹2,309.49, 8 enquiries (₹288.69 each); R 14 clicks, ₹344.56, 0; M 6
clicks, ₹135.74, 0. By keyword (clicks / cost / enquiries): "software development company" phrase 75 /
₹661.63 / 2; [software development company in coimbatore] 57 / ₹608.28 / 1; [software development
services in coimbatore] 48 / ₹524.54 / 2; [custom software development company in coimbatore] 24 /
₹443.79 / 2; [software development companies in coimbatore] 5 / ₹68.87 / 1; [erp software company in
coimbatore] 11 / ₹231.02 / 0; [erp software development company] 2 / ₹79.26 / 0; [custom erp software
development] 1 / ₹34.28 / 0; [app developers in coimbatore] 3 / ₹102.66 / 0; [mobile app developers in
coimbatore] 3 / ₹33.08 / 0; the other five keywords 1 click between them.
Search terms: 158 of 230 clicks visible (62 terms); almost all are "software company / companies in
coimbatore" wordings; junk about 11 clicks, ₹167 (other companies' names, "top ten in India" lists,
other cities). R's visible searches were all ERP-company searches (9 clicks, ₹222). Reading: D works
and is limited by its ₹240 stop on busy days; R and M have too few clicks to judge (at the campaign's
3.5% rate, 15 clicks would bring about half an enquiry). Today so far (not in the window): 26 clicks,
₹110.98, 1 form in D; R reached its 15th click.

**Mon 21 Dec about 13:00: owner says the Software enquiries were "mostly not" genuine; seven phrase
negatives added to ad group D only, on the owner's "Add them", verified in the list (campaign list 59
→ 66, seven rows at ad group level).** `"software companies"`, `"software company"`, `"it companies"`,
`"it company"`, `"it firms"`, `"it industry"`, `"startup"`. Reason: about 140 of D's 158 visible
clicks were company look-ups ("software companies in coimbatore" and similar), and 5 of the 6
traceable enquiries came from them. "software development company / companies" still match, because
"development" sits between the words; R and M are untouched, so "erp software companies in
coimbatore" still shows. Expected: D falls to a handful of clicks a week and the campaign's spend
drops by roughly ₹150-200 a day. Reversible by removing the seven rows. Review after one week (about
Mon 28 Dec) before deciding what to do with the freed budget. So the ₹349 per enquiry above
overstates the campaign: do not use it to argue for moving budget to Software.

**Mon 21 Dec final:** ₹813.79, 76 clicks, 3 forms (all Software D). College ₹396.54 (15 clicks,
stopped by the rule), School ₹233.79 (18), Software ₹183.46 (43). After the D negatives, Software's
visible clicks were other companies' names through the phrase keyword ("cts saravanampatti",
"cloudseed technologies coimbatore", "ar company near me").

**Tue 22 Dec final (read 18:40):** ₹833.64, 49 clicks, 5 enquiries. College ₹443.18 (15 clicks,
stopped by the rule at about 16:20; 3 Demo/Lead forms and 1 Call or WhatsApp tap, all ad group A, from
"college erp" and "college management system"), School ₹171.37 (14), Software ₹219.09 (20 clicks, 1
Call or WhatsApp tap in D). Junk: School 5 of 10 listed clicks, ₹63.74 (shalapro 2, skulex, edu mitra,
vidya cube); Software 7 of 12 listed clicks (infosys 3, capestart, embedded company, it services
companies, it solutions). The intended search "software development companies coimbatore" got 3
clicks for ₹6.03. Those junk phrases were offered as negatives three times and not answered: not
blocked.

**Wed 23 Dec about 10:35: phrase keyword `"software development company"` paused in ad group D, on the
owner's "Pause it", verified in the keyword list (Paused; the other 14 keywords still Eligible).**
Reason: it was the source of the other-company-name clicks, which change every day and cannot be
blocked one by one: this morning 3 of Software's 4 clicks (₹28.10 of ₹32.09: "cognisive coimbatore",
"info nimblix in", "zenvora technologies hadapsar"), and most of Tuesday's junk. Over 7-20 Dec it took
75 clicks, ₹661.63, for 2 enquiries. The exact keywords [software development company] and [software
development company in coimbatore] keep running. Expected: D gets quieter still. Reversible by
enabling the keyword again. Software since 7 Dec at this point: D 276 clicks / 12 enquiries (7 forms,
5 taps), R 15 / 0, M 6 / 0 (297 clicks, ₹3,224.43). Review still about Mon 28 Dec.

**Wed 23 Dec about 15:45: 30-day read (23 Nov - 22 Dec) on the owner's "optimise", then nine negatives
added.** Account: ₹14,988.41, 901 clicks, 29 enquiries (₹516.84 each). College ₹7,032.39 / 263 clicks
/ 9 (₹781.38 each); School ₹4,749.49 / 343 / 7 (₹678.50); Software ₹3,206.53 / 295 / 13 (₹246.66,
mostly not genuine by the owner's word).
By ad group (clicks / cost / enquiries): College A 187 / about ₹5,021 / 9 (₹558 each: [college
management system] 83 / ₹2,164.14 / 4, [college erp] 69 / ₹1,968.93 / 2, [college management
software] 20 / ₹487.58 / 2, [college erp software] 15 / ₹400.44 / 1); College B 50 / about ₹1,297 /
0; College E 24 / about ₹663 / 0; N no clicks. School S 198 / ₹2,705.68 / 7 (₹386 each: phrase
"school management system" 105 / ₹1,420.15 / 6, [school erp software] 5 / ₹64.92 / 1, [school
management system] 53 / ₹736.75 / 0, [school erp] 21 / ₹295.59 / 0); School H 145 / ₹2,043.81 / 0
([hostel management] 77 / ₹1,107.71, [hostel management system] 53 / ₹746.66); F no clicks.
So about ₹4,000 of the ₹14,988 (27%) went to three ad groups with no enquiry: College B and E and
School H. At A's and S's rates those 219 clicks would have been expected to bring about 8 enquiries.
By device (clicks / cost / enquiries): College phones 221 / ₹5,910.58 / 9, computers 42 / ₹1,121.81 /
0; School phones 301 / ₹4,169.99 / 4, computers 41 / ₹564.48 / 3; Software phones 202 / ₹2,239.66 /
6, computers 93 / ₹966.87 / 7. No consistent pattern, so no device change proposed.
Negatives added and verified (phrase, campaign level): School 155 → 159 `"shalapro"`, `"edu mitra"`,
`"skulex"`, `"vidya cube"` (5 clicks, ₹63.74 on Tue 22 Dec); Software 66 → 71 `"infosys"`,
`"capestart"`, `"embedded"`, `"it services"`, `"it solutions"` (8 clicks on 22-23 Dec). Segment set
back to None and the date range to Today. Asked the owner, not done: pausing College B and E and
School H (the owner had asked for hostel earlier, so H is the owner's call).

**Owner decision, Wed 23 Dec about 16:00: "no, add negative keywords only".** College B and E and
School H stay on; optimisation is through negative keywords. Do not propose pausing ad groups again
unless the owner asks.

**Wed 23 Dec about 17:10: 73 negatives added on the owner's approved plan, all at campaign level,
every word verified in the lists.** Chosen from all search terms of 23 Nov - 22 Dec against the
existing lists. Reversible by removing the rows.
- School 159 → 189. Names that got clicks (about ₹200, 15 clicks): `"school pad"`, `schoolpad`,
  `"one school suite"`, `"one school app"`, `mdm`, `"school desk"`, `"student graph"`,
  `"school mitra"`, `vedanta`, `imrdlms`, `imrd`, `gnanavyuham`, `schoolmate`, `schooleartherp`,
  `"school earth"`, `schoolease`, `"school 123"`. Student-project words, preventive:
  `"source code"`, `php`, `java`, `python`, `"er diagram"`, `dfd`, `uml`, `"use case"`, `synopsis`,
  `abstract`, `documentation`, `template`, `excel`.
- College 129 → 155. Names that got clicks (about ₹122, 4 clicks): `eadmission`, `oafportal`,
  `"oaf portal"`, `"nu erp"`, `agam`. Admission-seeker words, preventive: `"merit list"`,
  `eligibility`, `scholarship`, `entrance`, `"hall ticket"`, `"application status"`, `allotment`,
  `prospectus`. The same 13 student-project words as School.
- Software 71 → 88. Names and places that got clicks (about ₹99, 9 clicks): `"cts"`, `"wipro"`,
  `"cloudseed"`, `"soranova"`, `"cognisive"`, `"nimblix"`, `"zenvora"`, `"kolhapur"`, `"xeas"`.
  Large IT employers, preventive: `"tcs"`, `"hcl"`, `"accenture"`, `"bosch"`, `"kgisl"`,
  `"tech mahindra"`, `"capgemini"`, `"ibm"`.
- Left out on purpose: `"one school"` (would block "all in one school management software"),
  `report`, `exam`, `registration`, `booking`, `"near me"`, `pg`, `madrasah`, `"school dashboard"`,
  `"3.0"`.
- Limit of this change: the junk still open was only about ₹420 in 30 days (3% of spend). The
  roughly ₹4,000 on College B, College E and School H is not touched, because their clicks are on
  on-target wordings ("hostel management", "hostel management system", "campus management system",
  "university management system", "admission management") that negatives cannot filter.
- After the change: budgets ₹300 / ₹200 / ₹200, all three Eligible, date range Today, Segment None.

**Wed 23 Dec 17:19 check:** ₹666.34, 36 clicks, 1 enquiry (College A, Demo/Lead form, search
"collegeerp"). Balance ₹1,687.72. Software had no click after the 10:35 keyword pause.

**Owner decision, Wed 23 Dec about 17:50: Software Development campaign off from Thu 24 Dec.**
Done at 17:58 by pausing its three ad groups (D - Software Development, M - Mobile Apps,
R - ERP Development), not the campaign: the morning rule enables all three campaigns at 07:00-08:00
and would switch a paused campaign back on. So the campaign shows Enabled / Eligible with no active
ad group and cannot spend. Rules, budgets, keywords and negatives were not touched. To switch it
back on: enable the three ad groups (the phrase keyword "software development company" in D stays
paused). Software since 7 Dec at the stop: about 301 clicks, ₹3,260, 12 enquiries, all in D, which
the owner judged "mostly not" genuine. At 17:59 College (₹387.57) and School (₹257.88) were paused
by the hourly rule for the day; day total ₹699.16, 38 clicks.

**Thu 24 Dec final (read 18:58):** ₹561.02, 27 clicks, 1 enquiry (College ad group B, type not
checked). College ₹384.27 / 14 clicks (stopped by the rule), School ₹176.75 / 13, Software ₹0 (off).
Balance ₹874.13, no payment since 18 Dec. Week Mon-Thu about ₹2,908.

**Owner decision, Thu 24 Dec about 19:00: no ads on Fri 25 Dec (Christmas) and Sat 26 Dec.**
Done at about 19:15 through the ad schedule, because the morning rule would re-enable a paused
campaign. College (24457638856) and School (24457300776): schedule changed from
"Mondays - Fridays 08:30-18:30" + "Saturdays 08:30-13:30" to four rows, Mondays, Tuesdays,
Wednesdays and Thursdays, each 08:30-18:30. Ads restart by themselves on Mon 28 Dec 08:30.
Software schedule not touched (its ad groups are paused). Rules, budgets, bids and keywords not
touched. Google resets the per-row figures in the Ad schedule report when rows change.
**TO RESTORE before Fri 1 Jan 2027:** in each of the two campaigns add back "Fridays 08:30-18:30"
and "Saturdays 08:30-13:30". The owner answered "Yes, run both" for Fri 1 and Sat 2 Jan (24 Dec),
so restore on Mon 28 Dec; not before Sat 26 Dec 13:30, or ads would run on the holiday.

---

## 3. Keywords (start tight — phrase & exact only, no broad)

**Ad group A — College ERP (core)**
```
[college erp software]        "college erp software"
[college erp]                 "college management software"
[college management system]   "erp for colleges"
[best college erp software]   "college erp india"
```
**Ad group B — University / Campus**
```
[university erp]              "university management software"
[campus management system]    "campus erp software"
"education erp software"      "higher education erp"
```
**Ad group C — Regional**
```
"college erp tamil nadu"      "college erp coimbatore"
"college management software coimbatore"   "erp for colleges in tamil nadu"
"college erp karnataka"       "college erp bangalore"
```
**Ad group D — Pricing**
```
"college erp price"           "college erp cost"
"college management software price"        "campus erp pricing"
```
**Ad group E — Admissions**
```
[admission management software]            "admission management software"
"college admission software"               "online admission system for colleges"
"admission automation software"            "college admission management system"
```
**Ad group F — Fees**
```
[fee management software]                  "college fee management software"
"online fee collection software"           "fee collection system for colleges"
"fees management system for colleges"
```
**Ad group N — NAAC**
```
[naac software]                            "naac accreditation software"
[iqac software]                            "naac ssr software"
"aqar software"                            "naac documentation software"
```

### Negative keywords (campaign-level — add before launch)
```
free            download        crack           github
open source     project         mini project    final year
login           result          student login    sign in
job             jobs            salary          internship
pdf             ppt             notes           syllabus
school fees     mba             course          admission 2026
full form       meaning         what is         definition
training        tutorial        certification   class
tally           sap             odoo            oracle
apply           last date       counselling     cutoff
"admission form"  "fee structure"  "fees structure"  "pay fees"
grade           ranking         "accredited colleges"  "list of"
"peer team"     2027
```
The last four rows (added 10 Nov 2026 with ad groups E, F and N) remove students applying for admission
or paying fees and people looking up a college's NAAC grade. Deliberately **not** negative: `receipt`,
`fee payment`, `criteria`, `form` on its own — buyers search "fee receipt software", "online fee payment
software for colleges" and "naac criteria wise software". Watch the search-terms report in week 1 and add
what actually shows up.
The last three rows (added 10 Nov 2026) cut definition-seekers ("erp full form"), people looking for ERP
*training*, and searches for general-business ERP brands that are not college software.

> **Bid cap:** the ₹40–70 Manual CPC cap below is a planning guess. Before launch, check each keyword's
> "top of page bid (low/high range)" in Keyword Planner and set the cap inside that range — a cap below the
> low range means the ads simply won't show.

### Brand campaign (separate, ~₹50–100/day)
A second small Search campaign on exact/phrase `aveon infotech`, `aveon erp`, `aveon campus erp`, landing on
the homepage. It is cheap, stops competitors bidding on the name, and keeps brand clicks out of the main
campaign's numbers so the cost-per-lead there reflects new demand only.
These kill the student / portal-login / project-download traffic that dominates current impressions.

---

## 4. Responsive Search Ads

Google limits: **headlines ≤ 30 chars, descriptions ≤ 90 chars.** Give each ad group 10–12 headlines
+ 4 descriptions. Pin "College ERP Software" / the brand to Headline position 1 where relevant.

### Ad group A — College ERP (core)
**Headlines**
```
College ERP Software          (20)
Run Your College on One App   (27)
Trusted by 200+ Institutions  (28)
Admissions to Accreditation   (28)
NAAC & NBA Ready ERP          (20)
Book a Free College ERP Demo  (28)
One Login, Fourteen Modules   (28)
Go Live in About 30 Days      (24)
Built for Indian Colleges     (25)
Aveon Campus ERP              (16)
Cloud or On-Premise ERP       (23)
See a Live Demo Today         (21)
```
**Descriptions**
```
Admissions, exams, fees, hostel, library & payroll on one platform. Book a free demo.   (88)
Trusted by 200+ institutions and 1M+ students across India. See it on your campus.      (84)
NAAC, NBA & AICTE reporting built in. Go live in ~30 days. Get a transparent quote.      (85)
One database, one login, fourteen modules. Start small and add more — no migration.      (86)
```

### Ad group B — University / Campus
**Headlines**
```
University ERP Software       (23)
Campus Management System      (24)
One Platform for Your Campus  (28)
Multi-Campus Ready            (17)
NAAC/NBA/NIRF Reporting        (23)
Book a Free Demo              (15)
Trusted by 1M+ Students       (23)
Automate Your Whole Campus    (26)
Affiliated or Autonomous      (24)
Aveon Campus ERP              (16)
```
**Descriptions**
```
Admissions, academics, exams, fees & HR on one platform for universities. Free demo.     (85)
Multi-campus, OBE and accreditation reporting built in. Trusted across India.             (77)
Configured for your exam & academic workflow. Go live fast. Get an itemised quote.        (83)
Replace disconnected tools with one system. 200+ institutions already run on Aveon.       (85)
```

### Ad group C — Regional (swap {City} per ad group: Coimbatore / Tamil Nadu / Karnataka)
**Headlines**
```
College ERP in {City}         (≤30)
{City}'s Campus ERP Partner   (≤30)
Trusted by {City} Colleges    (≤30)
Book a Free Demo              (15)
Anna University Ready ERP     (24)
200+ Institutions Trust Us    (26)
Local Team, Fast Rollout      (24)
Aveon — Coimbatore Based      (24)
```
**Descriptions**
```
Campus ERP built for {City} colleges. Local team, on-site rollout. Book a free demo.      (≤90)
Admissions to accreditation on one platform. Trusted across Tamil Nadu. Free demo.        (82)
Coimbatore-based since 2012. 200+ institutions, 1M+ students. Get a quote today.          (80)
```

### Ad group D — Pricing
**Headlines**
```
College ERP Pricing           (21)
Transparent, Itemised Quotes  (28)
See How ERP Pricing Works     (25)
Per-Student or Per-Module     (25)
Get Your Custom Quote         (21)
No Hidden Fees                (13)
```
**Descriptions**
```
See exactly what drives college ERP cost and get a transparent, itemised quote.          (80)
Per-student or per-module pricing. Start small, scale later. Get a quote in a day.        (82)
```
> Lands on `/pricing`, which explains the model, the 5-year cost checklist and captures the lead.

### Ad group E — Admissions
**Headlines**
```
Admission Management Software (29)
Online Admission System       (23)
Automate College Admissions   (27)
Enquiry to Enrolment, Online  (28)
Online Forms & Fee Payment    (26)
Merit Lists in One Click      (24)
Trusted by 200+ Institutions  (28)
Go Live in About 30 Days      (24)
Book a Free Demo              (16)
Aveon Campus ERP              (16)
```
**Descriptions**
```
Online applications, merit lists, fee payment and enrolment on one platform. Free demo.   (87)
Replace paper admission registers. Track every enquiry to enrolment. Book a demo.         (81)
Part of Aveon College ERP: admissions flow into academics, exams and fees. No re-entry.   (87)
```

### Ad group F — Fees
**Headlines**
```
Fee Management Software       (23)
College Fee Collection System (29)
Online Fee Collection         (21)
Auto Receipts & Reminders     (25)
Track Dues in Real Time       (23)
Fee Reports in One Click      (24)
Built for Indian Colleges     (25)
Trusted by 200+ Institutions  (28)
Book a Free Demo              (16)
Aveon Campus ERP              (16)
```
**Descriptions**
```
Collect, track and reconcile college fees on one platform. Book a free demo.              (76)
Fee heads, concessions, dues and receipts in one system. Linked to student records.       (83)
Trusted by 200+ institutions and 1M+ students across India. Get a transparent quote.      (84)
```

### Ad group N — NAAC
**Headlines**
```
NAAC Accreditation Software   (27)
IQAC & NAAC Software          (20)
SSR & AQAR Data in One Place  (28)
NAAC Reports From Live Data   (27)
Criterion-Wise Data Capture   (27)
NAAC, NBA & NIRF Reporting    (26)
Stop Compiling NAAC by Hand   (27)
Trusted by 200+ Institutions  (28)
Book a Free Demo              (16)
Aveon Campus ERP              (16)
```
**Descriptions**
```
Capture NAAC data all year, not just before the audit. SSR and AQAR ready. Free demo.     (85)
IQAC, NAAC, NBA and NIRF reporting from the same campus data. Book a walkthrough.         (81)
Part of Aveon Campus ERP, trusted by 200+ institutions. See it on your own data.          (80)
```
> **Confirm before these run:** "Auto Receipts & Reminders", "Merit Lists in One Click" and
> "Criterion-Wise Data Capture" describe product features I have not seen demonstrated. Remove any headline
> the product does not actually do — an ad promise the demo cannot keep costs the lead.

### Assets / extensions (add all — they lift CTR for free)
- **Sitelinks:** Products · Pricing · Comparisons · Coimbatore / Tamil Nadu
- **Callouts:** 200+ Institutions · 1M+ Students · NAAC & NBA Ready · ~30-Day Go-Live · Cloud or On-Premise · Coimbatore Based
- **Structured snippets:** *Services* → Admissions, Examinations, Fees, Hostel, Library, HR & Payroll
- **Call extension:** +91 87540 06483 (Mon–Sat 8:30–18:30 IST)
- **Lead-form extension** (optional): mirrors the demo form for mobile.

---

## 5. Conversion setup (the site is already wired)

1. In Google Ads → **Goals → Conversions**, create a conversion action **"Demo/Lead"** (category *Submit lead form*, count *One*, value e.g. ₹50).
2. Copy its **Conversion ID** (`AW-XXXXXXXXX`) and **Conversion label**.
3. Set these on Vercel (Production env):
   ```
   NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXX
   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=<label>
   ```
4. Redeploy. `components/analytics/Pixels.tsx` registers the tag and `lib/analytics-conversions.ts`
   fires the conversion on every demo/contact/chatbot lead — no extra tag manager needed.
5. (Optional retargeting) set `NEXT_PUBLIC_META_PIXEL_ID` to also build a Meta audience from the same leads.
6. **Calls & WhatsApp:** create a second conversion action *Contact* (mark it **Secondary**) and set
   `NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL=<label>`. Every tap on a phone number or WhatsApp button reports to it.
7. **Which keyword produced the customer:** every lead email now lists the ad click id (`Ad: gclid`) and
   campaign tags the visitor arrived with. When a lead becomes a customer, upload that gclid under
   Google Ads → Conversions → **Uploads** (an "offline conversion") so bidding learns from real sales, not
   just form fills. Turn on **auto-tagging** in the account (Admin → Account settings) so the gclid is added.

What each lead type sends: demo ₹50 · chatbot ₹30 · contact ₹20 · buyer's-guide download ₹10 (all to the lead
label). A plain newsletter signup sends nothing.

Verify in Google Ads → Conversions → "Diagnostics" within 24h of the first test lead.

---

## 6. Budget & CPL math

| Budget/mo | ~Daily | Illustrative CPC | ~Clicks/mo | At 5% LP conv. | At 8% |
|---|---|---|---|---|---|
| ₹25,000 | ₹830 | ₹50 | ~500 | ~25 leads | ~40 leads |
| ₹50,000 | ₹1,660 | ₹55 | ~900 | ~45 leads | ~72 leads |

CPCs/conv. rates are planning placeholders — **replace with real data after week 2.** Target CPL to watch:
a demo lead that closes at ~15% into a ₹10–50 L deal justifies a healthy CPL; start by capping at
**≤ ₹2,000 per lead** and tighten from there.

---

## 7. Weekly optimisation checklist ([U])

- [ ] **Search terms report** → add junk terms to negatives (expect student/project queries early).
- [ ] Pause keywords with spend but 0 conversions after ~₹1,500 spent.
- [ ] Shift budget toward the ad group with the lowest CPL.
- [ ] Keep each RSA's "Ad strength" ≥ Good; swap the weakest headlines.
- [ ] Check landing-page conv. rate in GA4 (events already fire); fix the step that leaks.
- [ ] Confirm conversions are importing from the site tag (not double-counting).
- [ ] Once ≥15 conversions: switch bidding to **Maximise Conversions**, then **Target CPA**.

## 8. Launch checklist ([U])

- [ ] Conversion action created + env vars set on Vercel + redeployed + test lead verified.
- [ ] Negative keyword list added at campaign level.
- [ ] Geo = India (TN/KA weighted), Search-only, Search Partners OFF, Display OFF.
- [ ] All extensions added.
- [ ] Budget set to the chosen tier; bidding = Manual CPC cap at launch.
- [ ] Ad groups A + D live first; add B + C when CPL is proven.

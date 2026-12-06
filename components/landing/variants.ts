/**
 * Copy for the paid-ad landing pages. One layout (LandingPage.tsx), one entry
 * per ad theme, so each ad lands on a page that repeats what the ad promised
 * and carries the enquiry form.
 *
 * Product claims here are taken from lib/data/products.ts. Do not add a
 * feature, a timeline or a price that is not already stated on the site.
 */
export type LandingVariant = {
  /** URL segment under /get-started; empty for the default (college) page. */
  path: string;
  /** Product slug preselected in the demo form. */
  product: string;
  /** Name sent to analytics for the page view. */
  trackingName: string;
  metaTitle: string;
  metaDescription: string;
  headlineLead: string;
  headlineHighlight: string;
  intro: string;
  heroPoints: string[];
  reasonsTitle: string;
  /** Exactly four — the layout pairs them with four icons. */
  reasons: { title: string; text: string }[];
  modulesEyebrow: string;
  modulesTitle: string;
  modulesText: string;
  modules: string[];
  /** Third "what happens next" step; the first two are the same everywhere. */
  goLiveStep: { title: string; text: string };
  faqs: { q: string; a: string }[];
  /** The one published testimonial is from a college, so it is not shown on every page. */
  showTestimonial: boolean;
  closingTitle: string;
  whatsappMessage: string;
  /** Prefilled WhatsApp text for the lighter "get pricing" option under the form. */
  pricingMessage: string;

  // Everything below is optional. A page that leaves a field out keeps the
  // default wording, and a section whose field is absent is not rendered.

  /** Pill above the headline. Default: "Free 30-minute demo". */
  badge?: string;
  /** Heading and line above the form. */
  formTitle?: string;
  formNote?: string;
  /** Closing CTA button, and the short label on the phone bottom bar. */
  ctaLabel?: string;
  ctaShortLabel?: string;
  /** Ways to start, shown as cards side by side, each with its own button. */
  plans?: {
    eyebrow: string;
    title: string;
    note: string;
    items: {
      name: string;
      price: string;
      text: string;
      includes: string[];
      ctaLabel: string;
      /** Set: the button opens WhatsApp with this text. Unset: it scrolls to the form. */
      whatsappMessage?: string;
      highlighted?: boolean;
    }[];
  };
  /** How the product works, as numbered steps. */
  process?: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  /** Grouped detail lists. */
  details?: { eyebrow: string; title: string; groups: { title: string; items: string[] }[] };
  /** Row of contact options other than the form. */
  responses?: { title: string; text: string; callbackMessage: string };
};

const FAQ_COST = {
  q: "What does the demo cost?",
  a: "Nothing. The demo is free and carries no obligation.",
};

const FAQ_NEXT = {
  q: "What happens after I book?",
  a: "Our team responds within one business day to fix a time for a 30-minute walkthrough.",
};

/** Pricing as stated on /pricing; the 24-hour quote was confirmed by the owner on 13 Nov 2026. */
const FAQ_PRICE = {
  q: "How is it priced?",
  a: "By the number of students and the modules you switch on, on the cloud or on-premise. After a short scoping call we send an itemised quote within 24 hours.",
};

const GO_LIVE_GENERIC = {
  title: "Go live with your team trained",
  text: "Data migration, configuration, free on-campus staff training and a supervised go-live.",
};

export const collegeVariant: LandingVariant = {
  path: "",
  product: "college-erp",
  trackingName: "get_started",
  metaTitle: "Book a Free College ERP Demo | Aveon Infotech",
  metaDescription:
    "See Aveon's campus ERP in action. Trusted by 200+ institutions and 1M+ students. Book a free, personalized demo — our team responds within one business day.",
  headlineLead: "The campus ERP built for",
  headlineHighlight: "Indian colleges & universities",
  intro:
    "See exactly how Aveon runs admissions, academics, examinations, fees and accreditation on one platform, tailored to your institution in a 30-minute walkthrough.",
  heroPoints: [
    "One database, one login, fourteen modules",
    "Live in about 30 days for a single campus",
    "NAAC, NBA and AICTE reporting built in",
  ],
  reasonsTitle: "Built around how an Indian campus actually runs",
  reasons: [
    {
      title: "One platform, fourteen modules",
      text: "Admissions, academics, examinations, fees, hostel, library, HR and payroll on one database with one login.",
    },
    {
      title: "Live in about 30 days",
      text: "Data migration, configuration, role-based training and a supervised go-live for a single campus.",
    },
    {
      title: "NAAC, NBA and AICTE ready",
      text: "Accreditation reports and outcome-based education built in, not bolted on at audit time.",
    },
    {
      title: "Affiliated or autonomous",
      text: "Configured for your university's exam and academic workflow, from Anna University to Bharathiar.",
    },
  ],
  modulesEyebrow: "One system, every office",
  modulesTitle: "Enter a student once. Every office sees the same record.",
  modulesText:
    "Replace disconnected tools with one campus ERP. Start with a single module and add others later without migrating data between them.",
  modules: [
    "Admissions",
    "Academics",
    "Examinations",
    "Fees",
    "Hostel",
    "Library",
    "HR & payroll",
    "Accreditation reports",
  ],
  goLiveStep: {
    title: "Go live in about 30 days",
    text: "Data migration, configuration, free on-campus staff training and a supervised go-live for a single campus.",
  },
  faqs: [
    FAQ_COST,
    FAQ_PRICE,
    {
      q: "How long does implementation take?",
      a: "About 30 days for a single campus, including data migration, configuration and staff training.",
    },
    {
      q: "Can we start with one module?",
      a: "Yes. Begin with one module and add others later without migrating data between them.",
    },
    {
      q: "Does it suit affiliated and autonomous colleges?",
      a: "Yes. Aveon is configured for your university's exam and academic workflow, from Anna University to Bharathiar.",
    },
  ],
  showTestimonial: true,
  closingTitle: "Ready to see it on your campus?",
  whatsappMessage: "Hi Aveon, I'd like to know more about your campus ERP.",
  pricingMessage: "Hi Aveon, please share pricing for your College ERP. Our institution and student count:",
};

const schoolVariant: LandingVariant = {
  path: "school-erp",
  product: "school-erp",
  trackingName: "get_started_school",
  metaTitle: "Book a Free School ERP Demo | Aveon Infotech",
  metaDescription:
    "See Aveon's school management system in action: admissions, attendance, examinations, report cards, fees and a parent portal on one platform. Book a free demo.",
  headlineLead: "One school management system for",
  headlineHighlight: "admissions, academics, fees & parents",
  intro:
    "See how Aveon runs admissions, attendance, examinations, report cards, fees, transport and parent communication on one platform, in a 30-minute walkthrough tailored to your school.",
  heroPoints: [
    "One student record, from admission to the next year",
    "Attendance, marks, report cards and fees in one login",
    "Parent portal and communication built in",
  ],
  reasonsTitle: "Built around how a school actually runs",
  reasons: [
    {
      title: "One student record",
      text: "Admission, attendance, marks and fees sit on one record that carries into the next academic year.",
    },
    {
      title: "Academics and attendance",
      text: "Academics, timetables and attendance managed in one place.",
    },
    {
      title: "Examinations and report cards",
      text: "Examinations, marks and report cards produced from the same data.",
    },
    {
      title: "Parents kept informed",
      text: "A parent portal and built-in communication, with dashboards for the management.",
    },
  ],
  modulesEyebrow: "One system, the whole school",
  modulesTitle: "One system for the office, the teachers and the parents.",
  modulesText:
    "Replace registers and disconnected tools with one school ERP. Start with a single module and add others later without migrating data between them.",
  modules: [
    "Admissions",
    "Academics & timetable",
    "Attendance",
    "Examinations & report cards",
    "Fees",
    "Staff, HR & payroll",
    "Library & transport",
    "Parent portal",
  ],
  goLiveStep: GO_LIVE_GENERIC,
  faqs: [
    FAQ_COST,
    FAQ_PRICE,
    {
      q: "Is this the college ERP with a new name?",
      a: "No. School ERP is its own product, built for schools: admissions, attendance, examinations, report cards, fees, transport and a parent portal.",
    },
    {
      q: "Can we start with one module?",
      a: "Yes. Begin with one module and add others later without migrating data between them.",
    },
    FAQ_NEXT,
  ],
  showTestimonial: false,
  closingTitle: "Ready to see it for your school?",
  whatsappMessage: "Hi Aveon, I'd like a demo of your School ERP.",
  pricingMessage: "Hi Aveon, please share pricing for your School ERP. Our school and student count:",
};

const hostelVariant: LandingVariant = {
  path: "hostel-mess",
  product: "hostel-mess",
  trackingName: "get_started_hostel",
  metaTitle: "Book a Free Hostel Management System Demo | Aveon Infotech",
  metaDescription:
    "See Aveon's hostel and mess management system in action: room and bed allocation, biometric attendance, gate passes, complaints and mess billing. Book a free demo.",
  headlineLead: "Hostel and mess management for",
  headlineHighlight: "rooms, attendance, gate passes & mess billing",
  intro:
    "See how Aveon handles hostel applications, room and bed allocation, biometric attendance, leave and gate passes, complaints and full mess operations on one platform.",
  heroPoints: [
    "Room and bed allocation by building and wing",
    "Biometric attendance, leave and gate passes",
    "Mess menus, billing, stock and purchases",
  ],
  reasonsTitle: "Built around how a hostel actually runs",
  reasons: [
    {
      title: "Rooms and beds",
      text: "Buildings, wings, rooms and beds allocated and tracked, starting from the hostel application.",
    },
    {
      title: "Biometric attendance",
      text: "Hostel attendance captured biometrically, alongside leave, permission, outing and gate pass records.",
    },
    {
      title: "Complaints in one place",
      text: "Complaint management for residents and the warden's office.",
    },
    {
      title: "Complete mess operations",
      text: "Mess members, menus, attendance, billing, stock, recipes and purchases.",
    },
  ],
  modulesEyebrow: "One system for residential life",
  modulesTitle: "From the hostel application to the mess bill, on one record.",
  modulesText:
    "Replace registers and spreadsheets with one hostel and mess system. Start with this module and add others later without migrating data between them.",
  modules: [
    "Hostel applications",
    "Room & bed allocation",
    "Biometric attendance",
    "Leave & gate pass",
    "Complaints",
    "Mess menus & attendance",
    "Mess billing",
    "Stock & purchases",
  ],
  goLiveStep: GO_LIVE_GENERIC,
  faqs: [
    FAQ_COST,
    FAQ_PRICE,
    {
      q: "Does it cover the mess as well?",
      a: "Yes. Mess members, menus, attendance, billing, stock, recipes and purchases are part of the same product.",
    },
    {
      q: "Can we use only the hostel module?",
      a: "Yes. Begin with one module and add others later without migrating data between them.",
    },
    FAQ_NEXT,
  ],
  showTestimonial: true,
  closingTitle: "Ready to see it for your hostel?",
  whatsappMessage: "Hi Aveon, I'd like a demo of your Hostel & Mess management system.",
  pricingMessage: "Hi Aveon, please share pricing for your Hostel & Mess system. Our institution and number of residents:",
};

/*
 * Free fee collection offer, confirmed by the owner on 6 Dec 2026: the college
 * pays Aveon nothing for the fee collection software and pays only the payment
 * gateway's transaction charges, and the offer applies when fees are collected
 * through the payment gateway Aveon arranges for the college. Not confirmed, so
 * not stated anywhere: a charge percentage, a time limit, a student limit, or
 * free setup. The split of features between the free and priced options below
 * (own gateways, several gateways and bank accounts, Tally on the priced one)
 * is an assumption the owner approved in the plan; change it here if it moves.
 */
const FEES_FREE_CONDITION =
  "The offer applies when fees are collected through the payment gateway Aveon arranges for your institution.";

const feesVariant: LandingVariant = {
  path: "fees-management",
  product: "fees-management",
  trackingName: "get_started_fees",
  metaTitle: "Free Fee Collection Software for Colleges | Aveon Infotech",
  metaDescription:
    "Fee collection software with no software fee: you pay only payment gateway charges. Online payments, digital receipts, reminders and dues tracking. Book a demo.",
  badge: "Free fee collection software",
  headlineLead: "Free fee collection software for",
  headlineHighlight: "schools, colleges & universities",
  intro: `Use Aveon to collect fees online and pay nothing for the software. You pay only the payment gateway's transaction charges. ${FEES_FREE_CONDITION}`,
  heroPoints: [
    "No software fee to Aveon, only gateway charges",
    "Online and mobile app payments with instant receipts",
    "Reminders, dues tracking and collection reports",
  ],
  formTitle: "Get free fee collection software",
  formNote: "Tell us about your institution. We respond within one business day.",
  ctaLabel: "Get it free",
  ctaShortLabel: "Get it free",
  plans: {
    eyebrow: "Three ways to start",
    title: "Choose the option that fits your fee office",
    note: "Free means no licence or subscription fee to Aveon for the fee collection software. Payment gateway transaction charges are set by the gateway; ask us for the current rates before you decide.",
    items: [
      {
        name: "Free fee collection",
        price: "₹0 software fee",
        text: `Pay only the payment gateway's transaction charges. ${FEES_FREE_CONDITION}`,
        includes: [
          "Fee structures and installment plans",
          "Online payment by UPI, card and net banking",
          "Mobile app payment for parents and students",
          "Instant digital receipts",
          "Automated fee reminders",
          "Dues tracking and collection reports",
        ],
        ctaLabel: "Get it free",
        highlighted: true,
      },
      {
        name: "Fees with your own gateways",
        price: "Quoted by student count",
        text: "For institutions that want to keep their own gateway accounts, or run several gateways and bank accounts.",
        includes: [
          "Everything in free fee collection",
          "Your own gateway accounts",
          "TechProcess, Razorpay, PayU, PhonePe, Paytm and CCAvenue supported",
          "Multiple bank accounts, reported bank-wise",
          "Transfer of fee collections to Tally",
        ],
        ctaLabel: "Ask for pricing",
        whatsappMessage:
          "Hi Aveon, please share pricing for Fees Management with our own payment gateways. Our institution and student count:",
      },
      {
        name: "Fees with full campus ERP",
        price: "Quoted by students and modules",
        text: "Fees on the same student record as the rest of the campus, added module by module.",
        includes: [
          "Everything in fees with your own gateways",
          "Admissions and academics",
          "Examinations",
          "Hostel and mess billing",
          "No data migration between modules",
        ],
        ctaLabel: "Book a demo",
      },
    ],
  },
  reasonsTitle: "Built around how a fee office actually runs",
  reasons: [
    {
      title: "No software fee",
      text: "The fee collection software costs you nothing. You pay only the payment gateway's transaction charges on the gateway Aveon arranges.",
    },
    {
      title: "Online collection",
      text: "Parents pay by UPI, card or net banking from the mobile app or portal and get a digital receipt, with reminders before each due date.",
    },
    {
      title: "Dues and concessions",
      text: "Dues, scholarships, concessions, waivers, refunds and fee adjustments tracked together.",
    },
    {
      title: "Reports for management",
      text: "Collection and dues dashboards for the principal and management, by day, month, semester and department.",
    },
  ],
  process: {
    eyebrow: "How it works",
    title: "Fee collection in six steps",
    steps: [
      { title: "Configure fee structures", text: "Fee heads, amounts, late fees and installment schedules for each academic year." },
      { title: "Assign fees to students", text: "Applied by course, department, batch and student category, not student by student." },
      { title: "Remind parents", text: "Reminders by SMS, email and the mobile app before each due date and when a payment is overdue." },
      { title: "Collect online", text: "Parents and students pay by UPI, card or net banking from the mobile app or the web portal." },
      { title: "Issue receipts", text: "Each confirmed payment posts to the student's fee account and a digital receipt is issued at once." },
      { title: "Track dues and collections", text: "Pending fees, partial payments and overdue installments per student, with collection reports for management." },
    ],
  },
  details: {
    eyebrow: "What you get",
    title: "For parents, the fee office and management",
    groups: [
      {
        title: "Parents and students, in the app",
        items: [
          "Fee details and pending dues",
          "Upcoming installments",
          "Pay online at any time",
          "Past payments",
          "Download receipts",
        ],
      },
      {
        title: "Fee office",
        items: [
          "Fee structures and installment plans",
          "Scholarships, concessions and waivers",
          "Refunds and fee adjustments",
          "Cash and cheque receipts at the counter",
          "Defaulter lists",
        ],
      },
      {
        title: "Management reports",
        items: [
          "Fee assigned against fee collected",
          "Today's and month-wise collection",
          "Course-wise and department-wise collection",
          "Total outstanding dues",
          "Successful and failed transactions",
        ],
      },
      {
        title: "Supported gateways",
        items: ["TechProcess", "Razorpay", "PayU", "PhonePe", "Paytm", "CCAvenue"],
      },
    ],
  },
  responses: {
    title: "Not ready to fill in a form?",
    text: "Talk to us the way that suits you. We answer questions about the free offer, gateway charges and pricing directly.",
    callbackMessage: "Hi Aveon, please call me back about free fee collection software. My name, institution and a good time to call:",
  },
  modulesEyebrow: "One system for the fee office",
  modulesTitle: "From the fee structure to the receipt, on one record.",
  modulesText:
    "Replace manual receipts and spreadsheets with one fee system. Start with this module and add others later without migrating data between them.",
  modules: [
    "Fee structures",
    "Installment plans",
    "Online & app payments",
    "Digital receipts",
    "Fee reminders",
    "Dues tracking",
    "Scholarships & concessions",
    "Refunds & adjustments",
    "Tally integration",
    "Financial reports",
  ],
  goLiveStep: GO_LIVE_GENERIC,
  faqs: [
    {
      q: "Is the fee collection software really free?",
      a: `Yes. You pay Aveon no licence or subscription fee for the fee collection software. ${FEES_FREE_CONDITION}`,
    },
    {
      q: "What do we pay, then?",
      a: "Only the payment gateway's transaction charges on the fees collected online. The gateway sets those charges; ask us for the current rates before you decide.",
    },
    {
      q: "Which payment gateway is used?",
      a: "On the free option, the gateway Aveon arranges and integrates for your institution. If you want your own gateway accounts, choose the priced option.",
    },
    {
      q: "Can we use our existing payment gateway account?",
      a: "Yes, on the priced option. Aveon supports TechProcess, Razorpay, PayU, PhonePe, Paytm and CCAvenue, and you can run more than one gateway and bank account.",
    },
    {
      q: "How are the other options priced?",
      a: "By the number of students and the modules you switch on, on the cloud or on-premise. After a short scoping call we send an itemised quote within 24 hours.",
    },
    {
      q: "Can parents pay from a mobile app?",
      a: "Yes. Parents and students see fee details and dues in the Aveon mobile app, pay by UPI, card or net banking, and download receipts later.",
    },
    {
      q: "Does it work with Tally?",
      a: "Yes, on the priced options. Fee collection transactions are transferred to Tally under the fee heads you configured.",
    },
    {
      q: "Can we use only the fees module?",
      a: "Yes. Begin with fee collection and add other modules later without migrating data between them.",
    },
    FAQ_COST,
    FAQ_NEXT,
  ],
  showTestimonial: true,
  closingTitle: "Ready to collect fees without a software bill?",
  whatsappMessage: "Hi Aveon, I'd like a demo of your Fees Management software.",
  pricingMessage: "Hi Aveon, please share pricing for your Fees Management software. Our institution and student count:",
};

/** Variants served at /get-started/<path>. The college page is /get-started itself. */
const naacVariant: LandingVariant = {
  path: "naac",
  product: "iqac-naac-nba",
  trackingName: "get_started_naac",
  metaTitle: "Book a Free NAAC Software Demo | Aveon Infotech",
  metaDescription:
    "See Aveon's IQAC, NAAC and NBA software in action: criterion-wise data, SSR and AQAR documentation, outcome-based education and accreditation reports. Book a free demo.",
  headlineLead: "NAAC and NBA accreditation software for",
  headlineHighlight: "IQAC teams preparing SSR & AQAR",
  intro:
    "See how Aveon keeps IQAC, NAAC and NBA data in one system, so accreditation reports come from the records your departments already keep, in a 30-minute walkthrough.",
  heroPoints: [
    "NAAC's seven criteria and NBA for engineering programmes",
    "IQAC activities captured through the year, exported when you need them",
    "Outcome-based education and feedback in the same system",
  ],
  reasonsTitle: "Built around how an IQAC actually works",
  reasons: [
    {
      title: "IQAC cell in one place",
      text: "IQAC meetings, activities and coordination managed in one system.",
    },
    {
      title: "NAAC's seven criteria",
      text: "Data organised by the NAAC criteria framework, with accreditation documentation alongside.",
    },
    {
      title: "NBA for engineering",
      text: "NBA accreditation support for engineering programmes, with outcome-based education built in.",
    },
    {
      title: "Feedback and benchmarks",
      text: "Stakeholder feedback, surveys, quality indicators and benchmarking for your reports.",
    },
  ],
  modulesEyebrow: "One system for accreditation",
  modulesTitle: "Capture it once during the year. Report it when the cycle comes.",
  modulesText:
    "Replace year-end spreadsheet hunts with one accreditation system connected to your campus ERP. Start with this module and add others later without migrating data between them.",
  modules: [
    "IQAC cell",
    "NAAC criteria",
    "NBA accreditation",
    "Outcome-based education",
    "Feedback & surveys",
    "Quality indicators",
    "Accreditation reports",
    "Documentation",
  ],
  goLiveStep: GO_LIVE_GENERIC,
  faqs: [
    FAQ_COST,
    FAQ_PRICE,
    {
      q: "Does it cover NBA as well as NAAC?",
      a: "Yes. It covers IQAC, NAAC accreditation across the seven criteria, and NBA accreditation for engineering programmes.",
    },
    {
      q: "Can we use only the accreditation module?",
      a: "Yes. Begin with one module and add others later without migrating data between them.",
    },
    FAQ_NEXT,
  ],
  showTestimonial: true,
  closingTitle: "Ready to see it before your next cycle?",
  whatsappMessage: "Hi Aveon, I'd like a demo of your IQAC / NAAC / NBA software.",
  pricingMessage: "Hi Aveon, please share pricing for your IQAC / NAAC / NBA software. Our institution and student count:",
};

export const productVariants: LandingVariant[] = [schoolVariant, hostelVariant, feesVariant, naacVariant];

export function getProductVariant(path: string): LandingVariant | undefined {
  return productVariants.find((v) => v.path === path);
}

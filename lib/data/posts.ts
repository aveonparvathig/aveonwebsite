export type Post = {
  title: string;
  /** Shorter <title> tag; wins over the CMS title for search results only. */
  seoTitle?: string;
  slug: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  category: "news" | "insights" | "updates";
  /** Fallback body as plain paragraphs; Sanity posts use Portable Text. */
  paragraphs: string[];
  /**
   * Long-form body kept in the repo. When present it is shown in place of the
   * CMS copy (which is a few short paragraphs), after the opening paragraphs,
   * and `updatedAt` becomes the article's modified date.
   */
  sections?: PostSection[];
  updatedAt?: string;
  related?: { label: string; href: string }[];
};

export type PostSection = { heading: string; paragraphs?: string[]; list?: string[] };

/** Fallback content mirroring the Sanity `post` schema. */
export const posts: Post[] = [
  {
    title: "Why Integrated ERP Beats Point Solutions for Campuses",
    seoTitle: "Integrated ERP vs Point Solutions",
    slug: "integrated-erp-vs-point-solutions",
    excerpt:
      "Most institutions run five to ten disconnected tools. Here's what that really costs and what changes when everything shares one database.",
    author: "Aveon Editorial Team",
    publishedAt: "2026-07-21",
    category: "insights",
    paragraphs: [
      "Walk into a typical college office and count the software: one tool for admissions, another for fees, a third for attendance, spreadsheets for exams and a WhatsApp group holding it all together. Each tool works but none of them talk to each other.",
      "The cost shows up as re-entry: the same student's data typed into four systems, with four chances for error. It shows up at reporting time, when NAAC or AICTE asks for numbers that live in three places. And it shows up for parents and students, who juggle multiple logins for one campus.",
      "An integrated ERP changes the economics. Admission data flows to accounts, attendance flows to exam eligibility, payroll reads the same leave records the HR office maintains. One login, one database, one source of truth.",
    ],
    updatedAt: "2026-12-18",
    sections: [
      {
        heading: "What is a point solution?",
        paragraphs: [
          "A point solution is software that does one job: a fee collection tool, an attendance app, an online exam platform, a library package. Each is bought by the office that needs it, usually in a different year and from a different vendor. An integrated ERP is the opposite approach: one system, one database and one student record that every office works on.",
          "Neither is wrong in itself. The question for a principal or a trust is what the gaps between the tools are costing, because that cost never appears on an invoice.",
        ],
      },
      {
        heading: "Where the cost of point solutions shows up",
        list: [
          "Re-entry: a new student is typed into the admission tool, the fee system, the attendance app and the library package. Four entries, four chances to get a name or register number wrong.",
          "Reconciliation: the fee office and the exam office hold different lists of who is eligible, and someone has to match them before every hall ticket run.",
          "Reporting: NAAC, AICTE and university returns need numbers from several systems, so each report becomes a project of exports and spreadsheets.",
          "Logins: students, parents and staff keep a separate username for each tool, and the office answers the password calls.",
          "Vendors: every tool has its own renewal, its own support line and its own upgrade schedule, and no vendor owns the problem when two of them disagree.",
          "Decisions: management sees each department's figures a month late and never side by side.",
        ],
      },
      {
        heading: "What changes with an integrated ERP",
        paragraphs: [
          "The student is entered once, at admission. Attendance taken by faculty decides exam eligibility without a second list. A fee payment is visible to the exam office, the hostel and the library at once, so a no-dues check is a lookup, not a round of signatures. Payroll reads the leave that HR approved.",
          "Reporting changes most. When admissions, attendance, marks, fees and staff data sit in one database, an accreditation report is a query over records that already exist, and the IQAC stops chasing departments for files.",
        ],
      },
      {
        heading: "When a point solution is still the right choice",
        paragraphs: [
          "An honest comparison has two sides. A single tool is a reasonable choice when one office has an urgent problem, the budget covers only that problem this year, and the data it holds is not needed elsewhere. A specialised tool can also go deeper in one area than a general system does.",
          "The test is whether the tool's data has to be re-typed somewhere else. If it does, the saving on day one is paid back in staff time every term after that.",
        ],
      },
      {
        heading: "How to move from point solutions to one system",
        list: [
          "List every tool, register and spreadsheet in use, office by office, and note which ones hold the same student or staff data.",
          "Decide which copy of each record is the correct one. This is the real work of any migration.",
          "Start with the student record and the functions closest to it, usually admissions, academics and fees, then add examinations, HR, hostel and library.",
          "Run the old tool and the new module side by side for a short period before switching off the old one.",
          "Train by role. A fee clerk and a head of department need different sessions.",
        ],
      },
      {
        heading: "Questions to ask any ERP vendor",
        list: [
          "Is it one database, or separate modules joined by integrations?",
          "Can we start with a few modules and add the rest without migrating data again?",
          "Who moves our existing data, and what do you need from us?",
          "Which accreditation and university reports come out of the system as standard?",
          "Can we see it running on a process like ours before we decide?",
        ],
      },
      {
        heading: "How Aveon approaches it",
        paragraphs: [
          "That is the platform we build at Aveon: fourteen products that behave like one, because they share one database and one login. An institution can begin with the modules it needs most and add others later.",
        ],
      },
    ],
    related: [
      { label: "The benefits of unified campus management", href: "/blog/benefits-unified-campus-management" },
      { label: "ERP migration best practices", href: "/blog/erp-migration-best-practices" },
      { label: "College ERP", href: "/products/college-erp" },
    ],
  },
  {
    title: "An AI Chatbot That Actually Helps Students",
    slug: "ai-chatbot-for-students",
    excerpt:
      "Our LMS ships with an AI chatbot trained on your institution's own content. Here's how campuses are using it.",
    author: "Aveon Editorial Team",
    publishedAt: "2026-06-10",
    category: "updates",
    paragraphs: [
      "\"When is my fee due?\" \"What's my attendance percentage?\" \"Where do I get a bonafide certificate?\": the same questions arrive at the campus office every day, hundreds of times.",
      "The AI chatbot built into Aveon's LMS answers these instantly, because it's connected to the same ERP data the office uses. Students ask in plain language; the bot answers from their actual records.",
    ],
    updatedAt: "2026-12-18",
    sections: [
      {
        heading: "Why most campus chatbots do not reduce office traffic",
        paragraphs: [
          "A chatbot that answers from an FAQ page can tell a student that fees are due at the start of each term. It cannot tell that student how much they owe or by which date, and that is the question they actually have. So the student still walks to the counter, and the office decides the chatbot does not work.",
          "The questions students ask are about themselves. A chatbot is useful only when it can read the record the answer lives in.",
        ],
      },
      {
        heading: "What connected to the ERP means",
        paragraphs: [
          "The Aveon chatbot is part of the LMS and works on the same data as the campus ERP. Three everyday examples show the difference:",
        ],
        list: [
          "When is my fee due? The answer comes from the student's own fee record.",
          "What is my attendance percentage? The answer comes from the attendance faculty have marked.",
          "Where do I get a bonafide certificate? The student gets the process to follow, without queueing to ask.",
        ],
      },
      {
        heading: "What a campus chatbot should not do",
        list: [
          "It should never show one student another student's data. Ask any vendor how that is enforced.",
          "It should not handle sensitive conversations. A student in distress, or with a grievance, should be passed to a person.",
          "It should not guess. When the record has no answer, saying so and pointing to the right office is better than a confident wrong reply.",
        ],
      },
      {
        heading: "How to introduce a chatbot on campus",
        list: [
          "Ask the office staff for the questions they answer most often, and start with those.",
          "Check the data behind them first. A chatbot reading out-of-date fee or attendance records repeats the errors faster.",
          "Tell students what it can answer and what still needs the office.",
          "Review the questions it could not answer each month, and decide which are worth adding.",
        ],
      },
      {
        heading: "What to measure",
        paragraphs: [
          "The aim is a measurable drop in routine office queries, which frees staff for the conversations that need a person. Count counter and phone queries for a few weeks before the chatbot goes live, and again a term later. Track the share of questions the chatbot could not answer as well: that list tells you what to improve next.",
        ],
      },
    ],
    related: [
      { label: "LMS with AI chatbot", href: "/products/lms-ai-chatbot" },
      { label: "AI in higher education", href: "/blog/ai-in-higher-education" },
    ],
  },
  {
    title: "Going Live in 30 Days: How Implementation Works",
    seoTitle: "Going Live in 30 Days: ERP Implementation",
    slug: "erp-implementation-30-days",
    excerpt:
      "ERP has a reputation for year-long rollouts. Our playbook gets campuses live in weeks: here's the process.",
    author: "Aveon Editorial Team",
    publishedAt: "2026-05-02",
    category: "news",
    paragraphs: [
      "The biggest fear institutions have about ERP isn't price: it's the rollout. Everyone knows a campus where 'the new system' was two years of pain.",
      "Our implementation follows a fixed playbook: week one is data migration from your existing records; week two is configuration of your academic structure and workflows; week three is role-by-role training through Aveon Academy; week four is a supervised go-live with our team on campus.",
    ],
    updatedAt: "2026-12-18",
    sections: [
      {
        heading: "The four weeks",
        list: [
          "Week one, data migration: your existing student, staff and fee records are brought into the system.",
          "Week two, configuration: your academic structure and workflows are set up, including programmes, batches and approval steps.",
          "Week three, training: each role is trained on its own screens through Aveon Academy.",
          "Week four, go-live: the institution starts working on the system, supervised by our team on campus.",
        ],
      },
      {
        heading: "What your institution needs to have ready",
        list: [
          "One coordinator with the authority to get answers from every office.",
          "Your current records, in whatever form they are in: registers, spreadsheets or exports from older software.",
          "Decisions on the academic structure: programmes, batches, sections, fee heads and who approves what.",
          "Time in the calendar for staff training. Week three only works if people can attend.",
          "A go-live date that avoids admissions week and the examination period.",
        ],
      },
      {
        heading: "What can stretch the timeline",
        paragraphs: [
          "About thirty days is the usual figure for a single-campus institution. Multi-campus universities typically take six to ten weeks. Autonomous colleges rolling out the full Controller of Examinations module usually plan one more month ahead of their first exam cycle.",
          "Inside the institution, two things cause most delays: records that need cleaning before they can be migrated, and decisions that wait for a committee. Both are easier to settle before week one than during it.",
        ],
      },
      {
        heading: "Why a fixed plan works",
        paragraphs: [
          "The playbook works because the product is opinionated about education. We are not configuring a generic ERP to pretend it understands semesters, arrears and revaluation: it is built for them. That leaves the four weeks for your data and your people, not for teaching the software what a college is.",
        ],
      },
      {
        heading: "After go-live",
        paragraphs: [
          "Every institution gets a dedicated support contact reachable by phone and email, and new staff are trained through Aveon Academy as they join.",
        ],
      },
    ],
    related: [
      { label: "ERP migration best practices", href: "/blog/erp-migration-best-practices" },
      { label: "College ERP", href: "/products/college-erp" },
      { label: "How pricing works", href: "/pricing" },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

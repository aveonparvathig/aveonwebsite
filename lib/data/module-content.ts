import type { ModuleDeepContentProps } from "@/components/sections/ModuleDeepContent";

/*
 * Long-form copy for module pages that lack a bespoke content component.
 * Feature claims stay within what lib/data/products.ts and the ad landing
 * pages already state; do not add named gateways, accounting integrations or
 * numbers without the owner's confirmation.
 */

export const feesContent: ModuleDeepContentProps = {
  introTitle: "What is fee management software for colleges?",
  intro: [
    "Fee management software is the part of a campus ERP that runs a college's fee office: it holds every fee structure, collects payments online, issues digital receipts, tracks dues and records scholarships, concessions, refunds and adjustments, then turns all of it into financial reports. Aveon Fees Management does this on the same database as admissions, academics and examinations, so a student's fee record is the same record every other office sees.",
    "Most Indian colleges still split fee work between a counter register, a spreadsheet of dues and a separate accounting package. Every term that means re-typing receipts, chasing parents for payments that were already made, and reconciling totals by hand before the auditor arrives. With fees inside the ERP, the fee structure is set once per programme and batch, every payment lands against the right student and head, and the accounts team reads collections and outstanding dues from a dashboard instead of compiling them.",
    "You can start with the fees module on its own and add admissions, exams, hostel or HR later without migrating data between systems.",
  ],
  stepsTitle: "How fee collection works in Aveon",
  steps: [
    { title: "Set up fee structures", text: "Define fee heads, amounts and installment plans per programme, batch and category, once, before the term starts." },
    { title: "Apply to students", text: "Apply each structure to students by programme and batch instead of keying fees in student by student." },
    { title: "Collect payments online", text: "Parents and students pay online through the integrated payment gateway, and the payment posts to their fee account." },
    { title: "Issue digital receipts", text: "Every payment produces a digital receipt immediately, so duplicate or lost paper receipts stop being a problem." },
    { title: "Track dues and adjustments", text: "Outstanding dues, scholarships, concessions, waivers, refunds and fee adjustments sit together on each student's account." },
    { title: "Report and reconcile", text: "Collection, dues and concession reports come from the system for the management, the auditor and the accounts team." },
  ],
  featuresTitle: "Fee management features",
  features: [
    { title: "Fee structures & installment plans", text: "Programme-, batch- and category-wise fee heads with installment schedules that match how your college actually bills." },
    { title: "Online payment gateway integration", text: "Students and parents pay online; payments post to the student's fee account without manual entry." },
    { title: "Digital receipts", text: "Instant, consistent receipts for every payment, retrievable later from the student's record." },
    { title: "Dues tracking", text: "See who owes what, for which head and installment, across the whole college or one class." },
    { title: "Scholarships, concessions & waivers", text: "Record scholarships, concessions and waivers against the right student and fee head so dues are always correct." },
    { title: "Refunds & fee adjustments", text: "Handle refunds and corrections with a record of what changed, instead of overwriting the original entry." },
    { title: "Financial reports & dashboards", text: "Collections, outstanding dues and concession totals for the principal, management and auditors." },
    { title: "One record with the rest of the ERP", text: "Fees share the student record with admissions, academics, examinations and hostel, so offices stop reconciling separate lists." },
  ],
  rolesTitle: "Who uses it",
  roles: [
    { role: "Accounts & fee office", text: "Set up structures, record payments, issue receipts and follow up on dues from one screen." },
    { role: "Principal & management", text: "See collections and outstanding dues at any time without asking for a spreadsheet." },
    { role: "Students & parents", text: "Pay online and get a receipt immediately, without a trip to the counter." },
    { role: "Scholarship & admin staff", text: "Apply scholarships and concessions to the right students and heads with a clear record." },
  ],
  connectedTitle: "Connected Aveon modules",
  connected: [
    { label: "College ERP", href: "/products/college-erp", text: "Admissions, academics, OBE, exams and NAAC reporting on the same database as fees." },
    { label: "Hostel & Mess", href: "/products/hostel-mess", text: "Hostel and mess billing on the same ERP as tuition fees." },
    { label: "School ERP", href: "/products/school-erp", text: "Fee management for schools, with a parent portal for payments and receipts." },
  ],
  faqs: [
    {
      question: "What is fee management software?",
      answer: "Fee management software automates an institution's fee office: fee structures, online payment, receipts, dues, scholarships, concessions, refunds and financial reports. In a campus ERP it shares the student record with admissions, academics and exams.",
    },
    {
      question: "Can we use only the fees module?",
      answer: "Yes. Colleges can start with Aveon Fees Management alone and add other modules later. Because every Aveon module uses one database, adding modules later needs no data migration between them.",
    },
    {
      question: "Does Aveon support online fee payment?",
      answer: "Yes. Aveon Fees Management includes online payment gateway integration, so students and parents can pay online and receive a digital receipt.",
    },
    {
      question: "Can the software handle installments, scholarships and concessions?",
      answer: "Yes. Fee structures support installment plans, and scholarships, concessions, waivers, refunds and fee adjustments are recorded against each student's account.",
    },
    {
      question: "Is it suitable for schools as well as colleges?",
      answer: "Yes. The fees module is used by colleges and universities, and schools get the same capability within Aveon School ERP alongside a parent portal.",
    },
    {
      question: "How is fee management software priced?",
      answer: "Aveon is priced by the number of students and the modules you switch on, on the cloud or on-premise. After a short scoping call we send an itemised quote within 24 hours.",
    },
  ],
};

export const onlineExamContent: ModuleDeepContentProps = {
  introTitle: "What is online examination software?",
  intro: [
    "Online examination software lets a college create, schedule, conduct, proctor and evaluate tests on computers or devices instead of paper. Aveon Online Examination covers the full cycle: a question bank, randomised test creation, scheduled and on-demand exams, live and AI-assisted proctoring, automatic evaluation and scoring, result processing with mark sheets, and analytics on how students performed.",
    "Because it runs inside the Aveon campus ERP, the exam already knows the student list, the course and the batch, and results flow back into the student's academic record. That removes the usual export-and-import between a standalone test tool and the college's records, and it keeps internal assessments, model exams and online tests in the same place the Controller of Examinations and faculty already work.",
    "Online examination is a separate product from Aveon's Controller of Examination (COE) module, which runs university-pattern semester exams, hall allocation, seating and result publication. Many colleges use both: COE for end-semester exams, online examination for internal tests, quizzes and practice.",
  ],
  stepsTitle: "How an online exam runs in Aveon",
  steps: [
    { title: "Build the question bank", text: "Faculty add questions to a shared, course-wise question bank that grows every semester." },
    { title: "Create a randomised test", text: "Tests draw questions from the bank, so each student can receive a different paper from the same pool." },
    { title: "Schedule or open on demand", text: "Fix a date and time window for the whole batch, or open a test on demand for practice and re-tests." },
    { title: "Proctor the exam", text: "Invigilate live, with AI-assisted proctoring to help flag unusual behaviour during the test." },
    { title: "Evaluate automatically", text: "Answers are evaluated automatically and scores are available instantly after submission." },
    { title: "Publish results and analyse", text: "Process results into mark sheets and review performance reports by student and class." },
  ],
  featuresTitle: "Online examination features",
  features: [
    { title: "Question bank", text: "A reusable, course-wise bank of questions that faculty build on year after year." },
    { title: "Randomised test creation", text: "Papers assembled from the bank with randomisation, reducing copying between students." },
    { title: "Scheduled & on-demand exams", text: "Time-bound exams for a batch, or on-demand tests for practice and re-attempts." },
    { title: "Live & AI-assisted proctoring", text: "Supervise remotely, with AI assistance to help invigilators spot irregularities." },
    { title: "Auto-evaluation & instant scoring", text: "Scores calculated automatically the moment a student submits." },
    { title: "Result processing & mark sheets", text: "Results compiled into mark sheets without re-entering marks." },
    { title: "Exam analytics", text: "Performance reports by student and class to show where teaching needs attention." },
    { title: "Connected to the campus ERP", text: "Student lists, courses and results shared with the rest of Aveon, so there is no import/export step." },
  ],
  rolesTitle: "Who uses it",
  roles: [
    { role: "Faculty", text: "Build question banks, create tests and see instant results and analytics for their courses." },
    { role: "Exam cell / COE office", text: "Schedule exams across departments and process results into mark sheets." },
    { role: "Students", text: "Take tests online at the scheduled time or on demand, and see scores immediately." },
    { role: "HODs & principal", text: "Review performance trends across classes and courses from the analytics." },
  ],
  connectedTitle: "Connected Aveon modules",
  connected: [
    { label: "Controller of Examination (COE)", href: "/products/coe", text: "University-pattern semester exams: timetables, hall allocation and seating, evaluation and results." },
    { label: "LMS & AI Chatbot", href: "/products/lms-ai-chatbot", text: "Course content and assessments, with a chatbot for student questions." },
    { label: "College ERP", href: "/products/college-erp", text: "Academics, OBE attainment and NAAC reporting on the same student record." },
  ],
  faqs: [
    {
      question: "What is online examination software?",
      answer: "Online examination software lets institutions create, schedule, conduct, proctor and evaluate exams digitally. Aveon's covers question banks, randomised tests, scheduled and on-demand exams, live and AI-assisted proctoring, auto-evaluation, result processing and analytics.",
    },
    {
      question: "How is online examination different from the COE module?",
      answer: "The Controller of Examination (COE) module runs university-pattern semester exams: timetables, hall allocation and seating, evaluation, revaluation and results. Online examination runs computer-based tests such as internal assessments, quizzes and practice tests. Both share the Aveon student record.",
    },
    {
      question: "Does Aveon support proctoring for online exams?",
      answer: "Yes. Aveon Online Examination supports live proctoring and AI-assisted proctoring to help invigilators identify irregular behaviour during a test.",
    },
    {
      question: "Are online exams evaluated automatically?",
      answer: "Yes. Aveon evaluates submissions automatically and shows scores instantly, then processes results into mark sheets.",
    },
    {
      question: "Can each student get a different question paper?",
      answer: "Yes. Tests are created from a question bank with randomisation, so students can receive different papers drawn from the same pool of questions.",
    },
    {
      question: "How is online examination software priced?",
      answer: "Aveon is priced by the number of students and the modules you switch on, on the cloud or on-premise. After a short scoping call we send an itemised quote within 24 hours.",
    },
  ],
};

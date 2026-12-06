import type { ModuleDeepContentProps } from "@/components/sections/ModuleDeepContent";

/*
 * Long-form copy for module pages that lack a bespoke content component.
 * Feature claims stay within what lib/data/products.ts and the ad landing
 * pages already state; do not add named gateways, accounting integrations or
 * numbers without the owner's confirmation.
 *
 * Fees page, confirmed by the owner on 4 Dec 2026: the six supported gateways
 * (TechProcess, Razorpay, PayU, PhonePe, Paytm, CCAvenue), multiple bank
 * accounts, Tally, mobile app payment and SMS/email/app reminders. Wording is
 * "supported gateways" (not "partners") and one-way "transfer to Tally" until
 * the owner confirms formal partnerships or two-way sync.
 */

export const feesContent: ModuleDeepContentProps = {
  introTitle: "What is fee management software for colleges?",
  intro: [
    "Fee management software is the part of a campus ERP that runs the fee office of a school, college or university: it holds every fee structure, collects payments online, issues digital receipts, tracks dues and records scholarships, concessions, refunds and adjustments, then turns all of it into financial reports. Aveon Fees Management does this on the same database as admissions, academics and examinations, so a student's fee record is the same record every other office sees.",
    "Most Indian colleges still split fee work between a counter register, a spreadsheet of dues and a separate accounting package. Every term that means re-typing receipts, chasing parents for payments that were already made, and reconciling totals by hand before the auditor arrives. With fees inside the ERP, the fee structure is set once per programme and batch, every payment lands against the right student and head, and the accounts team reads collections and outstanding dues from a dashboard instead of compiling them.",
    "Online collection is not tied to one provider. Aveon supports TechProcess, Razorpay, PayU, PhonePe, Paytm and CCAvenue, and a college can run more than one gateway and more than one bank account in the same ERP, with each gateway mapped to the account it settles into. Parents and students pay from the Aveon mobile app or the web portal by UPI, card or net banking; the counter still records cash and cheque. Fee collection transactions are transferred to Tally under the fee heads you configured, so the accounts team does not key the same receipts twice.",
    "You can start with the fees module on its own and add admissions, exams, hostel or HR later without migrating data between systems.",
  ],
  stepsTitle: "How fee collection works in Aveon",
  steps: [
    { title: "Configure fee structures", text: "Define fee categories, fee heads, amounts, late fees and installment schedules for each academic year, once, before the term starts." },
    { title: "Assign fees to students", text: "Apply each structure by course, department, programme, batch and student category instead of keying fees in student by student." },
    { title: "Notify students and parents", text: "Reminders go out by SMS, email and the mobile app before each due date, and again when an installment is overdue." },
    { title: "Collect payments", text: "Parents and students pay through the mobile app or web portal by UPI, card or net banking. The counter records cash and cheque." },
    { title: "Issue digital receipts", text: "A confirmed payment posts to the student's fee account and a digital receipt is issued at once, ready to download or reprint." },
    { title: "Monitor outstanding dues", text: "Pending fees, partial payments, overdue installments, concessions and refunds sit together on each student's account." },
    { title: "Reconcile and transfer to Tally", text: "Check collections bank by bank and gateway by gateway, then transfer the fee collection entries to Tally under your fee heads." },
    { title: "Review collection reports", text: "Management reads collections, outstanding dues and concession totals from the dashboard, by day, month, semester or department." },
  ],
  featuresTitle: "Fee management features",
  features: [
    { title: "Fee structures & installment plans", text: "Course-, department-, programme-, batch- and category-wise structures for each academic year, billed by semester, term or year. Tuition, admission, examination, hostel, transport and miscellaneous fees each get their own head, with installment schedules and late fees." },
    { title: "Multiple payment gateways", text: "Supported gateways: TechProcess, Razorpay, PayU, PhonePe, Paytm and CCAvenue. Run one or several; UPI, card and net banking payments post to the student's fee account without manual entry, and failed or pending transactions are tracked separately." },
    { title: "Multiple bank accounts", text: "Configure every institutional bank account, map each gateway to the account it settles into, and read collections bank-wise when you reconcile." },
    { title: "Mobile app fee payment", text: "Parents and students see fee details, dues and upcoming installments in the Aveon mobile app, pay from it and download receipts later." },
    { title: "Automated fee reminders", text: "Scheduled reminders before the due date, overdue notices and payment confirmations by SMS, email and app notification, in place of phone follow-ups." },
    { title: "Tally integration", text: "Fee collection transactions are transferred to Tally under your configured fee heads, which removes duplicate entry and shortens bank reconciliation." },
    { title: "Digital receipts", text: "Instant receipts for online, cash and cheque payments, retrievable and reprintable from the student's record, with cancelled and adjusted receipts kept on file." },
    { title: "Dues tracking", text: "See who owes what, for which head and installment, student-wise or by course, department, class and batch, including partial payments, overdue installments and defaulter lists." },
    { title: "Scholarships, concessions & waivers", text: "Merit scholarships, category-based concessions, management-approved discounts and full or partial waivers are recorded against the right student and fee head, with the approval on file, so dues are always correct." },
    { title: "Refunds & fee adjustments", text: "Handle refunds, excess and advance payments and corrections with an approval record and audit trail, instead of overwriting the original entry." },
    { title: "Financial reports & dashboards", text: "A live dashboard of collections and outstanding dues for the principal, management and auditors, with the reports listed below behind it." },
    { title: "One record with the rest of the ERP", text: "Fees share the student record with admissions, academics, examinations, hostel and transport, so offices stop reconciling separate lists." },
  ],
  reportsTitle: "Fee reports and dashboards",
  reportGroups: [
    {
      title: "Collections",
      items: [
        "Fee assigned against fee collected",
        "Today's collection",
        "Month-wise and year-wise collection",
        "Semester-wise collection",
        "Course-wise and department-wise collection",
      ],
    },
    {
      title: "Outstanding dues",
      items: [
        "Total outstanding dues",
        "Student-wise pending balances",
        "Class-wise and department-wise dues",
        "Overdue installments",
        "Fee defaulter list",
      ],
    },
    {
      title: "Payments & transactions",
      items: [
        "Gateway-wise collection",
        "Bank-wise collection",
        "Payment-mode-wise collection",
        "Successful and failed transactions",
        "Daily transaction summary with references",
      ],
    },
    {
      title: "Concessions & refunds",
      items: [
        "Scholarship summary",
        "Concession-wise report",
        "Fee waiver report",
        "Refund summary",
        "Fee adjustment report",
      ],
    },
  ],
  rolesTitle: "Who uses it",
  roles: [
    { role: "Accounts & fee office", text: "Set up structures, record payments, issue receipts and follow up on dues from one screen." },
    { role: "Principal & management", text: "See collections and outstanding dues at any time without asking for a spreadsheet." },
    { role: "Students & parents", text: "Pay from the mobile app, get a receipt immediately and check dues and past payments without a trip to the counter." },
    { role: "Scholarship & admin staff", text: "Apply scholarships and concessions to the right students and heads with a clear record." },
  ],
  benefitsTitle: "What changes for the fee office",
  benefits: [
    "Receipts are issued by the system, so the counter stops writing and re-typing them.",
    "Reminders go out on schedule in place of phone follow-ups before every due date.",
    "Parents pay from the mobile app and check dues and past payments without visiting the counter.",
    "Each gateway and each bank account is reconciled on its own figures.",
    "Fee collections reach Tally without a second round of data entry.",
    "Outstanding dues are visible per student, class and department at any time.",
    "Scholarships, concessions and waivers stay on record with their approvals.",
    "One student fee record is shared by accounts, admissions, examinations and hostel.",
  ],
  connectedTitle: "Connected Aveon modules",
  connected: [
    { label: "College ERP", href: "/products/college-erp", text: "Admissions, academics, OBE, exams and NAAC reporting on the same database as fees." },
    { label: "University ERP", href: "/products/university-erp", text: "Fee collection across campuses and departments on one university-wide student record." },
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
      answer: "Yes. Colleges can start with Aveon Fees Management alone and add other modules later, such as admissions, academics, examinations, hostel and transport. Because every Aveon module uses one database, adding modules later needs no data migration between them.",
    },
    {
      question: "Which payment gateways does Aveon Fees Management support?",
      answer: "Aveon supports TechProcess, Razorpay, PayU, PhonePe, Paytm and CCAvenue. Students and parents can pay by UPI, debit or credit card and net banking, and each successful payment updates the student's fee account and produces a digital receipt.",
    },
    {
      question: "Can a college use more than one payment gateway at the same time?",
      answer: "Yes. Several gateways can run in the same ERP, subject to the college's own arrangement with each provider. Collections are reported gateway-wise, so each one can be reconciled separately.",
    },
    {
      question: "Can we manage multiple bank accounts in one ERP?",
      answer: "Yes. A college can configure all its institutional bank accounts, map each payment gateway to the account it settles into, and view collections and transaction references bank-wise.",
    },
    {
      question: "Does Aveon Fees Management integrate with Tally?",
      answer: "Yes. Fee collection transactions are transferred from Aveon to Tally, organised by the fee heads you configured. The accounts team does not re-enter receipts, and bank reconciliation starts from matching figures.",
    },
    {
      question: "Can parents pay fees through a mobile app?",
      answer: "Yes. In the Aveon mobile app, parents and students can view fee details, pending dues and upcoming installments, pay online, see past payments and download receipts. Reminders reach them by SMS, email and app notification.",
    },
    {
      question: "Can the software handle installments, scholarships and concessions?",
      answer: "Yes. Installment schedules can be set by academic year, semester or term. Merit scholarships, category-based concessions, discounts and full or partial waivers are recorded against each student's account with the approval on file.",
    },
    {
      question: "Does the system send automated fee reminders?",
      answer: "Yes. Reminders are scheduled from the fee calendar: before an installment falls due, when a payment is pending and when it is overdue. They reach parents and students by SMS, email and mobile app notification, and a confirmation follows each successful payment.",
    },
    {
      question: "Can students download previous fee receipts?",
      answer: "Yes. Every receipt stays on the student's record. Students and parents can download past receipts from the mobile app at any time, and the fee office can reprint them.",
    },
    {
      question: "Can the system handle refunds and excess payments?",
      answer: "Yes. Eligible refunds, excess payments, advance payments and adjustments between fee heads are recorded with an approval record, a refund status and an audit trail, without overwriting the original entry.",
    },
    {
      question: "Can management monitor total collections and outstanding dues?",
      answer: "Yes. The dashboard shows fee assigned, fee collected, today's collection and total outstanding dues, with student-wise balances, bank-wise collections and gateway-wise transactions behind each figure.",
    },
    {
      question: "Can we generate fee reports for each department?",
      answer: "Yes. Collection and dues reports can be filtered by course, department, programme, academic year, payment mode and bank account.",
    },
    {
      question: "Is it suitable for schools as well as colleges?",
      answer: "Yes. The fees module is used by colleges and universities, and schools get the same capability within Aveon School ERP alongside a parent portal.",
    },
    {
      question: "How is fee management software priced?",
      answer: "Fee collection on its own carries no software fee when fees are collected through the payment gateway Aveon arranges for your institution; you pay only the gateway's transaction charges. With your own gateways or other modules, Aveon is priced by the number of students and the modules you switch on, on the cloud or on-premise. After a short scoping call we send an itemised quote within 24 hours.",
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

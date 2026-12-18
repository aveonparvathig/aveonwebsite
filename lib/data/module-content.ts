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

/*
 * Admission management page (/products/admission-management), added 18 Dec 2026.
 * Admissions is a module of College, University and School ERP, not a 15th
 * product, so it is not in lib/data/products.ts. Every feature named here is
 * already listed under "Admission Management" on those three product pages;
 * do not add merit lists, counselling rounds, entrance tests or messaging
 * channels without the owner's confirmation.
 */
export const admissionProduct = {
  title: "Admission Management",
  slug: "admission-management",
  category: "management" as const,
  tagline: "Admission Management System",
  description:
    "Admission management for colleges, universities and schools: enquiries, online and offline applications, certificate verification, online payment and one-step conversion from candidate to student.",
  features: [
    "Online & offline admission",
    "Website enquiry & candidate profile",
    "Application sales & course preference",
    "Certificate verification",
    "Online payment & candidate-to-student conversion",
    "Admission reports & student strength analysis",
  ],
  order: 0,
};

export const admissionContent: ModuleDeepContentProps = {
  introTitle: "What is an admission management system?",
  intro: [
    "An admission management system is the software a college, university or school uses to run admissions from the first enquiry to the day the applicant becomes a student. It records enquiries, takes applications online and at the counter, holds each candidate's profile, qualifications and course preference, records the payment, tracks certificate verification and converts the admitted candidate into a student record.",
    "Aveon Admission Management is a module of Aveon College ERP, University ERP and School ERP. The record created at admission is the same record that academics, fees, examinations, hostel and library use afterwards, so nothing is typed in a second time.",
    "Many institutions still run admissions on paper forms, a spreadsheet of enquiries and a separate fee register. The cost shows up twice. First as re-entry: each admitted student is typed again into the student register, the fee system and the ID-card list. Then as missing answers: nobody can say how many enquiries became applications, or how many students each programme has admitted, without counting by hand.",
    "With admissions inside the ERP, an enquiry from the website or the front office becomes a candidate record. The application adds qualifications, contact details and course preference. Certificates are verified against it. When the candidate is admitted, one conversion step creates the student, and admission reports and student strength analysis read from the same records.",
  ],
  stepsTitle: "How admissions work in Aveon",
  steps: [
    { title: "Capture the enquiry", text: "Enquiries from the website form and the front office are recorded as candidates, with contact details and the course they asked about." },
    { title: "Take the application", text: "Applications are accepted online or at the counter, and application sales are recorded, so both routes end up in one list." },
    { title: "Complete the candidate profile", text: "Qualifications, contact details and course preference are held on the candidate's profile, ready for the office to review." },
    { title: "Record the payment", text: "Candidates can pay online, and the payment is recorded against their application." },
    { title: "Verify certificates", text: "The office checks the candidate's certificates against the application and records the verification." },
    { title: "Convert candidate to student", text: "An admitted candidate becomes a student in one step. The profile, qualifications and course carry over to the student record." },
    { title: "Record scholarships", text: "Scholarships are recorded against the admitted student, so the fee office starts from the right figure." },
    { title: "Review admission reports", text: "Admission reports and student strength analysis show management where each course stands during the admission season." },
  ],
  featuresTitle: "Admission management features",
  features: [
    { title: "Online & offline admission", text: "Run online applications and counter admissions side by side. Both create the same candidate record, so the office works from one list." },
    { title: "Website enquiry", text: "An enquiry submitted on your website arrives in the ERP as a candidate, instead of sitting in an inbox waiting to be copied." },
    { title: "Application sales", text: "Record applications issued and sold, so the number of forms out matches the number of applications that come back." },
    { title: "Candidate enquiry & profile", text: "Each candidate has one profile from first enquiry onward, which the admission office updates as the application progresses." },
    { title: "Qualification & contact details", text: "Previous qualifications and contact details are captured on the application and stay with the student after admission." },
    { title: "Course preference", text: "Candidates state the course they are applying for, and the office sees demand course by course." },
    { title: "Certificate verification", text: "Verification of a candidate's certificates is recorded against the application, so it is clear who has been checked and who has not." },
    { title: "Online payment", text: "Candidates pay online during admission, and the payment sits on the same record as the application." },
    { title: "Candidate-to-student conversion", text: "One step turns an admitted candidate into a student. No one re-types the application into a student register." },
    { title: "Bulk student import", text: "Bring existing students in from Excel, with their photos, when you first move to the ERP or admit a large batch at once." },
    { title: "Scholarship management", text: "Record scholarships at admission so that the student's fee account reflects them from the first term." },
    { title: "Admission reports & student strength", text: "Admission reports and student strength analysis are produced from the admission records, in place of manual counts." },
  ],
  rolesTitle: "Who uses it",
  roles: [
    { role: "Admission office", text: "Record enquiries, receive applications, verify certificates and convert admitted candidates from one screen." },
    { role: "Principal & management", text: "Follow admissions and student strength during the season without asking for a spreadsheet." },
    { role: "Applicants & parents", text: "Enquire on the website, apply online and pay online, without a trip to the campus for each step." },
    { role: "Accounts & fee office", text: "Start each student's fee account from the admission record, with scholarships already on it." },
  ],
  benefitsTitle: "What changes for the admission office",
  benefits: [
    "An admitted candidate becomes a student without being typed in again.",
    "Every enquiry is on record, so follow-up does not depend on a notebook.",
    "Online and counter applications sit in one list.",
    "Certificate verification is recorded against each candidate.",
    "Student strength is a report, not a manual count.",
    "Fees, academics and examinations start from the admission record.",
  ],
  connectedTitle: "Where the admission record goes next",
  connected: [
    { label: "College ERP", href: "/products/college-erp", text: "Admissions for affiliated and autonomous colleges, on the same database as academics, OBE, examinations and NAAC data." },
    { label: "University ERP", href: "/products/university-erp", text: "Admission, registration and student records for a university, connected to examinations, fees and research." },
    { label: "School ERP", href: "/products/school-erp", text: "Online admission and enquiry, application management and registration for schools, with a parent portal." },
    { label: "Fees Management", href: "/products/fees-management", text: "Fee structures, online collection and receipts that pick up each student from the admission record." },
  ],
  faqs: [
    {
      question: "What is an admission management system?",
      answer: "An admission management system runs an institution's admissions from enquiry to enrolment: enquiries, applications, candidate profiles, payments, certificate verification and the conversion of admitted candidates into students. In a campus ERP it shares one record with academics, fees and examinations.",
    },
    {
      question: "Is Aveon Admission Management a separate product?",
      answer: "It is a module of Aveon College ERP, University ERP and School ERP. In a demo we walk through admissions on your own process and help you decide which modules your institution should start with.",
    },
    {
      question: "Does it handle both online and offline admissions?",
      answer: "Yes. Online applications and counter admissions both create the same candidate record, so the admission office works from a single list.",
    },
    {
      question: "Can applicants pay online?",
      answer: "Yes. Candidates can pay online during admission, and the payment is recorded against their application.",
    },
    {
      question: "What happens after a candidate is admitted?",
      answer: "The candidate is converted to a student in one step. The profile, qualifications and course carry over, and the same student record is then used for academics, attendance, fees, examinations, library and hostel.",
    },
    {
      question: "Can we import our existing students?",
      answer: "Yes. Students can be imported in bulk from Excel, including their photos.",
    },
    {
      question: "Does it work for schools as well as colleges?",
      answer: "Yes. Aveon School ERP includes online admission and enquiry, application management, candidate registration, student profiles and qualifications, document details and admission reports.",
    },
    {
      question: "Can we see it before deciding?",
      answer: "Yes. The demo is free. We show admissions on a process like yours, from enquiry to student conversion.",
    },
  ],
};

/*
 * LMS & AI Chatbot page body, added 18 Dec 2026. Feature claims stay within
 * the product's own feature list (lib/data/products.ts) and what the site's
 * guides already say about the chatbot: it answers from the student's own ERP
 * record. Do not name languages, messaging channels, video tools or content
 * standards without the owner's confirmation.
 */
export const lmsContent: ModuleDeepContentProps = {
  introTitle: "What is a learning management system with an AI chatbot?",
  intro: [
    "A learning management system (LMS) is the software a college uses to deliver courses online: faculty publish course material, set assignments and assessments, and follow each student's progress, while students find everything for a course in one place. Aveon LMS adds an AI chatbot that answers students' routine questions straight away.",
    "Aveon LMS is integrated with the campus ERP's course and enrolment data. A student who is enrolled in a course in the ERP is in the course in the LMS, and faculty do not maintain a second list of classes.",
    "The chatbot is connected to the ERP, so it is not a generic FAQ bot. Questions such as \"when is my fee due?\", \"what is my attendance?\" and \"how do I get a bonafide certificate?\" are answered from the student's own record. Those are the questions that fill a campus office every day, and a chatbot that can only repeat the FAQ page does not reduce them.",
  ],
  stepsTitle: "How teaching and learning run on Aveon LMS",
  steps: [
    { title: "Faculty build the course", text: "Faculty author the course and add its learning material, organised the way the course is taught." },
    { title: "Students open their courses", text: "Students see the courses they are enrolled in, with the material, assignments and assessments for each." },
    { title: "Set assignments & assessments", text: "Faculty set assignments and online assessments, and students complete them in the LMS." },
    { title: "Discuss", text: "Discussion forums give each course a place for questions and answers outside the classroom." },
    { title: "Ask the chatbot", text: "Students ask routine questions in plain language and the AI chatbot answers at once, from their own record." },
    { title: "Track progress", text: "Progress tracking and analytics show faculty how each student and each course is doing." },
  ],
  featuresTitle: "LMS and AI chatbot features",
  features: [
    { title: "Course authoring & delivery", text: "Faculty create courses and deliver learning material to the students enrolled in them." },
    { title: "AI chatbot for student support", text: "Instant answers to routine student queries, such as fee dates, attendance and certificate requests, from the student's own ERP record." },
    { title: "Assignments", text: "Set, collect and review assignments inside the course, in place of paper and email." },
    { title: "Online assessments", text: "Run assessments online as part of the course." },
    { title: "Progress tracking & analytics", text: "See progress student by student and course by course, so faculty can act before the end of term." },
    { title: "Discussion forums", text: "Course forums where students and faculty carry on the conversation after class." },
    { title: "Certificates & gamification", text: "Award certificates on completion and use gamification to keep students engaged." },
    { title: "One record with the ERP", text: "Courses and enrolments come from the campus ERP, so the LMS and the office work from the same student data." },
  ],
  rolesTitle: "Who uses it",
  roles: [
    { role: "Faculty", text: "Publish course material, set assignments and assessments, and follow each student's progress." },
    { role: "Students", text: "Find every course in one place, submit work online and get routine answers from the chatbot." },
    { role: "HODs & academic heads", text: "See learning progress across courses from the analytics, without collecting reports." },
    { role: "Campus office", text: "Spend less time on repeated questions, because the chatbot answers them from the student's record." },
  ],
  benefitsTitle: "What changes on campus",
  benefits: [
    "Course material, assignments and assessments for a course are in one place.",
    "Faculty do not keep a separate list of students for the LMS.",
    "Students get routine answers at once, at any hour.",
    "The chatbot answers from the student's actual record, so the answer is specific to them.",
    "Progress is visible during the term, not only after the examination.",
    "Office staff keep their time for the conversations that need a person.",
  ],
  connectedTitle: "Connected Aveon modules",
  connected: [
    { label: "College ERP", href: "/products/college-erp", text: "The course and enrolment data the LMS runs on, with academics, OBE, examinations and fees." },
    { label: "University ERP", href: "/products/university-erp", text: "LMS as part of a university-wide platform across departments and campuses." },
    { label: "Online Examination", href: "/products/online-examination", text: "Question banks, scheduled online exams, proctoring and auto-evaluation for formal examinations." },
    { label: "AI in higher education", href: "/blog/ai-in-higher-education", text: "Our guide to where AI works on an Indian campus today, including chatbots on live ERP data." },
  ],
  faqs: [
    {
      question: "What is a learning management system (LMS)?",
      answer: "A learning management system is software for delivering courses online. Faculty publish course material, set assignments and assessments and track progress, and students find everything for a course in one place.",
    },
    {
      question: "What does the AI chatbot answer?",
      answer: "Routine student questions, for example when a fee is due, what their attendance is, or how to get a bonafide certificate. Because the chatbot is connected to the ERP, it answers from the student's own record.",
    },
    {
      question: "How is this different from a generic FAQ chatbot?",
      answer: "A generic chatbot repeats what is on an FAQ page. The Aveon chatbot is connected to the campus ERP, so its answers are about the individual student who is asking.",
    },
    {
      question: "Is the LMS connected to the college ERP?",
      answer: "Yes. Aveon LMS is integrated with the ERP's course and enrolment data, so students enrolled in a course in the ERP are in that course in the LMS.",
    },
    {
      question: "Does the LMS support online assessments?",
      answer: "Yes. Assignments and online assessments are part of the LMS. For formal examinations with question banks and proctoring, see Aveon Online Examination.",
    },
    {
      question: "Can we see it before deciding?",
      answer: "Yes. The demo is free, and we show the LMS and the chatbot on courses like yours.",
    },
  ],
};

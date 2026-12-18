import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct, applyProductOverrides, type Product } from "@/lib/data/products";
import { productJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import CTASection from "@/components/sections/CTASection";
import RelatedGuides from "@/components/blog/RelatedGuides";
import CompareVendorsLinks from "@/components/sections/CompareVendorsLinks";
import ProductHeroImage, { productImages } from "@/components/sections/ProductHeroImage";
import UniversityERPContent, { universityErpFaqs } from "@/components/sections/UniversityERPContent";
import CollegeERPContent, { collegeErpFaqs } from "@/components/sections/CollegeERPContent";
import SchoolERPContent, { schoolErpFaqs } from "@/components/sections/SchoolERPContent";
import HrmPayrollContent, { hrmPayrollFaqs } from "@/components/sections/HrmPayrollContent";
import CoeContent, { coeFaqs } from "@/components/sections/CoeContent";
import LibraryContent, { libraryFaqs } from "@/components/sections/LibraryContent";
import HostelContent, { hostelFaqs } from "@/components/sections/HostelContent";
import InventoryContent, { inventoryFaqs } from "@/components/sections/InventoryContent";
import ModuleDeepContent from "@/components/sections/ModuleDeepContent";
import { feesContent, onlineExamContent, lmsContent } from "@/lib/data/module-content";
import { fetchOrFallback } from "@/lib/sanity";
import { productBySlugQuery } from "@/lib/queries";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type ProductPageProps = { params: Promise<{ slug: string }> };

/** Products whose hero heading reads "Aveon <name>" with a gradient brand word. */
const brandedTitles: Record<string, string> = {
  "university-erp": "University Management System",
  // Keyword-first H1: page one for "college erp software" is held by pages that say it in the H1.
  "college-erp": "College ERP Software for Affiliated and Autonomous Colleges",
  "school-erp": "School Management System for CBSE, State-Board & Matriculation Schools",
  "coe": "Controller of Examination & Examination Management Software",
  "online-examination": "Online Examination Software for Colleges",
  "fees-management": "Fee Management Software for Colleges & Schools",
  // Category-first headings: buyers search "hostel management system", not the product's short name.
  "hostel-mess": "Hostel & Mess Management System for Colleges",
  "library-management": "Library Management System for Colleges & Schools",
  "inventory-management": "Inventory Management System for Campuses",
  "hrm-payroll": "HR & Payroll Software for Educational Institutions",
  "lms-ai-chatbot": "Learning Management System (LMS) with AI Chatbot",
};

async function loadProduct(slug: string): Promise<Product | undefined> {
  const product = await fetchOrFallback<Product | undefined>(
    productBySlugQuery,
    getProduct(slug),
    { slug },
  );
  return product ? applyProductOverrides(product) : product;
}

const defaultGuides = ["what-is-campus-erp", "benefits-unified-campus-management", "erp-migration-best-practices"];
const guidesBySlug: Record<string, string[]> = {
  "college-erp": ["what-is-campus-erp", "obe-implementation-guide", "naac-accreditation-checklist"],
  "university-erp": ["what-is-campus-erp", "multi-campus-management-guide", "nirf-ranking-parameters-explained"],
  "lms-ai-chatbot": ["ai-in-higher-education", "obe-implementation-guide", "what-is-campus-erp"],
  coe: ["obe-implementation-guide", "nba-accreditation-guide", "naac-accreditation-checklist"],
  "online-examination": ["obe-implementation-guide", "ai-in-higher-education", "what-is-campus-erp"],
  "fees-management": ["what-is-campus-erp", "erp-migration-best-practices", "benefits-unified-campus-management"],
  "iqac-naac-nba": ["naac-accreditation-checklist", "nba-accreditation-guide", "aicte-approval-compliance-checklist"],
};

/** Per-slug SEO overrides (title/description/keywords) for high-value pages. */
const seoOverrides: Record<string, Metadata> = {
  // Description-only overrides: the product copy (local or CMS) runs past the
  // ~160 characters Google shows, so the meta description gets a shorter cut.
  "lms-ai-chatbot": {
    title: "Learning Management System (LMS) with AI Chatbot",
    description:
      "Learning management system for colleges with an AI chatbot: courses, assignments, online assessments, progress tracking and instant answers to student queries.",
    keywords: [
      "Learning Management System",
      "LMS for Colleges",
      "LMS Software",
      "College LMS",
      "AI Chatbot for Colleges",
      "AI Chatbot for Students",
      "LMS with AI Chatbot",
      "Online Assessment Software",
    ],
  },
  "inventory-management": {
    title: "Inventory Management System for Campuses",
    description:
      "Inventory management for educational institutions: items, suppliers, stores, purchases, stock receipts, issues, transfers, returns and inventory reports.",
    keywords: [
      "Inventory Management System",
      "Inventory Management Software",
      "Inventory ERP Software",
      "Stock Management System",
      "School Inventory Management Software",
      "College Inventory Management System",
      "University Inventory Management Software",
      "Store Management Software",
      "Inventory Control System",
      "Digital Inventory Management",
    ],
  },
  "hostel-mess": {
    title: "Hostel & Mess Management System",
    description:
      "Hostel and mess management for colleges and universities: applications, rooms, attendance, leave, gate passes, mess billing, menus, stock and purchases.",
    keywords: [
      "Hostel Management System",
      "Hostel & Mess Management Software",
      "College Hostel Management System",
      "University Hostel Management Software",
      "Hostel ERP Software",
      "Hostel Room Allocation Software",
      "Hostel Attendance Management System",
      "Hostel Mess Management System",
      "Mess Billing Software",
      "College Mess Management Software",
    ],
  },
  "library-management": {
    title: "Library Management System Software",
    description:
      "Library management system for schools, colleges and universities: catalogues, accession, circulation, subscriptions, stock verification and OPAC search.",
    keywords: [
      "Library Management System",
      "Library Management Software",
      "Digital Library Management System",
      "College Library Management Software",
      "University Library Management System",
      "School Library Management Software",
      "Library ERP Software",
      "OPAC Library Software",
      "Library Catalogue Management",
      "Library Circulation Management",
    ],
  },
  "coe": {
    title: "Examination Management & COE Software",
    description:
      "Examination management and COE software for colleges and universities: question papers, timetables, hall seating, evaluation, results and mark sheets.",
    keywords: [
      "Examination Management System",
      "Controller of Examination Software",
      "COE Software",
      "University Examination Software",
      "College Examination Management System",
      "Exam Automation Software",
      "COE Management System",
      "University Result Management System",
      "Examination Scheduling Software",
      "Question Paper Management System",
      "Exam Hall Management Software",
    ],
  },
  "hrm-payroll": {
    title: "HR Management & Payroll Software",
    description:
      "HR and payroll software for educational institutions: recruitment, leave, biometric attendance, salary calculation, payroll, appraisal and payslips.",
    keywords: [
      "HR Management & Payroll Software",
      "Human Resource Management Software",
      "Payroll Software for Colleges",
      "Payroll Software for Universities",
      "Employee Management System",
      "Staff Management Software",
      "HRMS for Educational Institutions",
      "Employee Attendance Software",
      "Face Recognition Attendance Software",
      "Leave Management System",
      "Payroll Processing Software",
      "Staff Appraisal Software",
    ],
  },
  "school-erp": {
    title: "School Management System & School ERP Software",
    description:
      "School management software for CBSE, state-board and matriculation schools: admissions, attendance, fees, exams, report cards, transport and a parent app.",
    keywords: [
      "School Management Software",
      "School Management Software India",
      "School ERP Software",
      "School Management System",
      "School Fee Management Software",
      "Student Management System",
      "School Administration Software",
      "School Attendance Management Software",
      "School Examination Management System",
      "CBSE School Management Software",
      "Parent App for Schools",
      "Digital School Management System",
    ],
  },
  "university-erp": {
    title: "University ERP & Management System",
    description:
      "University management system connecting admissions, academics, examinations, fees, library, hostel, HR, research and placement on one platform.",
    keywords: [
      "University Management System",
      "University ERP Software",
      "University ERP",
      "University Management Software",
      "Higher Education ERP",
      "University Academic Management System",
      "University Examination Management System",
      "University Student Management System",
      "University Fee Management Software",
      "University HR & Payroll Software",
      "University Hostel Management System",
      "University Library Management System",
    ],
  },
  "college-erp": {
    // "College management system" is what buyers type (paid-search terms, Dec 2026);
    // "campus ERP software" keeps the phrase the page already ranks for.
    title: "College Management System & Campus ERP Software",
    description:
      "College management system and ERP software for affiliated and autonomous colleges: admissions, attendance, OBE, exams, fees, hostel and NAAC reports in one.",
    keywords: [
      "College Management System",
      "College ERP Software",
      "Campus ERP",
      "Campus ERP Software",
      "College Management Software",
      "College ERP Software in India",
      "College ERP for Affiliated Colleges",
      "College ERP for Autonomous Colleges",
      "Campus Management System",
      "Higher Education ERP",
      "Academic Management System",
      "Student Management System",
      "COE Management System",
      "College Fee Management Software",
      "College Hostel Management Software",
      "College Library Management Software",
      "College HR & Payroll Software",
      "College Placement Management Software",
    ],
  },
  "fees-management": {
    title: "College & School Fee Management Software",
    description:
      "Fee management software for colleges and schools: Razorpay, PayU, Paytm and more, multi-bank collection, Tally integration, reminders and digital receipts.",
    keywords: [
      "University Fee Management Software",
      "Student Fee Payment Software",
      "Student Dues Management Software",
      "Automated Fee Reminder Software",
      "Online Fee Collection Software",
      "Fee Management Software with Tally Integration",
      "Fee Management Software",
      "Fee Management Software for Colleges",
      "College Fee Management System",
      "School Fee Management Software",
      "Online Fee Payment System",
      "Fee Collection Software",
    ],
  },
  "online-examination": {
    title: "Online Examination Software for Colleges",
    description:
      "Online examination software for colleges and universities: question banks, randomised papers, AI-assisted proctoring, auto-evaluation and instant results.",
    keywords: [
      "Online Examination Software",
      "Online Exam Software",
      "Online Examination System",
      "Online Examination Software for Colleges",
      "Online Test Software",
      "Online Proctoring Software",
      "Online Assessment Software",
      "Secure Online Exam Software",
      "Online Examination Platform for Colleges",
      "AI Proctoring Software",
    ],
  },
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) return {};
  const override = seoOverrides[slug];
  return {
    title: override?.title ?? product.title,
    description: override?.description ?? product.description,
    ...(override?.keywords ? { keywords: override.keywords } : {}),
  };
}


export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) notFound();

  /** Products with a bespoke content component — the generic Key Features
   *  grid (sourced from CMS data) is redundant and hidden for these. */
  const richContentSlugs = new Set([
    "university-erp",
    "college-erp",
    "school-erp",
    "hrm-payroll",
    "coe",
    "library-management",
    "hostel-mess",
    "inventory-management",
    "fees-management",
    "online-examination",
    "lms-ai-chatbot",
  ]);
  const hasRichContent = richContentSlugs.has(product.slug);

  const jsonLd = [
    productJsonLd(product, productImages[product.slug]),
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Products", href: "/products" },
      { name: product.title, href: `/products/${product.slug}` },
    ]),
    ...(product.slug === "college-erp" ? [faqJsonLd(collegeErpFaqs)] : []),
    ...(product.slug === "university-erp" ? [faqJsonLd(universityErpFaqs)] : []),
    ...(product.slug === "school-erp" ? [faqJsonLd(schoolErpFaqs)] : []),
    ...(product.slug === "hrm-payroll" ? [faqJsonLd(hrmPayrollFaqs)] : []),
    ...(product.slug === "coe" ? [faqJsonLd(coeFaqs)] : []),
    ...(product.slug === "library-management" ? [faqJsonLd(libraryFaqs)] : []),
    ...(product.slug === "hostel-mess" ? [faqJsonLd(hostelFaqs)] : []),
    ...(product.slug === "inventory-management" ? [faqJsonLd(inventoryFaqs)] : []),
    ...(product.slug === "fees-management" ? [faqJsonLd(feesContent.faqs)] : []),
    ...(product.slug === "online-examination" ? [faqJsonLd(onlineExamContent.faqs)] : []),
    ...(product.slug === "lms-ai-chatbot" ? [faqJsonLd(lmsContent.faqs)] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero: 2-column split ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 to-white border-b border-navy-100">
        {/* ambient glows */}
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-primary-200/30 blur-[100px]" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-accent-200/20 blur-[80px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-6 pt-14 pb-8 sm:pb-10 lg:grid-cols-2 lg:pt-20 lg:pb-10 min-h-[550px] lg:min-h-[600px]">

          {/* Left: text */}
          <div className="flex flex-col justify-center">
            <span className="inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-600 w-fit">
              {product.tagline}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-navy-900 sm:text-5xl xl:text-6xl">
              <>
                <span className="block text-balance text-[28px] font-semibold leading-[1.12] tracking-tight text-navy-900 sm:text-[34px] xl:text-[40px]">
                  <span className="bg-gradient-to-br from-primary-600 to-primary-700 bg-clip-text font-extrabold text-transparent">Aveon</span> {brandedTitles[product.slug] ?? product.title}
                </span>
                <span aria-hidden className="mt-5 block h-1.5 w-20 rounded-full bg-gradient-to-r from-primary-600 to-accent-500" />
              </>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy-600">
              {product.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact#demo"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgb(29_111_242_/_0.4)] transition hover:bg-primary-600"
              >
                Get a DEMO →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-navy-200 bg-white px-7 py-3 text-sm font-semibold text-navy-800 transition hover:border-primary-400 hover:text-primary-600"
              >
                Talk to Us
              </Link>
            </div>
          </div>

          {/* Right: product dashboard hero image */}
          <div className="relative w-full h-full">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-100/40 via-transparent to-accent-100/30 blur-2xl" />
              <div className="relative w-full h-full overflow-hidden rounded-2xl border border-navy-100 shadow-2xl">
                <ProductHeroImage slug={product.slug} title={product.title} />
              </div>
            </div>
        </div>
      </section>

      {product.slug === "university-erp" && <UniversityERPContent />}
      {product.slug === "college-erp" && <CollegeERPContent />}
      {product.slug === "school-erp" && <SchoolERPContent />}
      {product.slug === "hrm-payroll" && <HrmPayrollContent />}
      {product.slug === "coe" && <CoeContent />}
      {product.slug === "library-management" && <LibraryContent />}
      {product.slug === "hostel-mess" && <HostelContent />}
      {product.slug === "inventory-management" && <InventoryContent />}
      {product.slug === "fees-management" && <ModuleDeepContent {...feesContent} />}
      {product.slug === "online-examination" && <ModuleDeepContent {...onlineExamContent} />}
      {product.slug === "lms-ai-chatbot" && <ModuleDeepContent {...lmsContent} />}

      {/* ── Key Features (only for products without a bespoke content page) ── */}
      {!hasRichContent && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">Key Features</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-5 shadow-card"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <p className="text-sm font-medium text-navy-800">{feature}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Related Products ── */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900">Related Products</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {products
            .filter((p) => p.slug !== product.slug)
            .slice(0, 4)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="rounded-full border border-navy-200 px-5 py-2.5 text-sm font-medium text-navy-800 hover:border-primary-400 hover:text-primary-600"
              >
                {p.title}
              </Link>
            ))}
          {/* Admissions is a module with its own page, not an entry in the products list. */}
          {["college-erp", "university-erp", "school-erp", "fees-management"].includes(product.slug) && (
            <Link
              href="/products/admission-management"
              className="rounded-full border border-navy-200 px-5 py-2.5 text-sm font-medium text-navy-800 hover:border-primary-400 hover:text-primary-600"
            >
              Admission Management
            </Link>
          )}
        </div>
      </section>

      {["college-erp", "university-erp", "school-erp"].includes(product.slug) && <CompareVendorsLinks />}
      <RelatedGuides slugs={guidesBySlug[product.slug] ?? defaultGuides} />
      <CTASection />
    </>
  );
}

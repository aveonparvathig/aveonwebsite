import type { Metadata } from "next";
import Link from "next/link";
import { productJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import CTASection from "@/components/sections/CTASection";
import RelatedGuides from "@/components/blog/RelatedGuides";
import ModuleDeepContent from "@/components/sections/ModuleDeepContent";
import { admissionContent, admissionProduct } from "@/lib/data/module-content";

/*
 * Admissions is a module of College, University and School ERP, not a product
 * of its own, so this page has its own route instead of an entry in
 * lib/data/products.ts (which drives the "14 products" count and the menu).
 */
export const metadata: Metadata = {
  title: "Admission Management System for Colleges & Schools",
  description:
    "Admission management system for colleges, universities and schools: enquiries, online and offline applications, certificate verification and student conversion.",
  keywords: [
    "Admission Management System",
    "Admission Management Software",
    "College Admission Management System",
    "Online Admission System for Colleges",
    "School Admission Management Software",
    "University Admission Management System",
    "Student Admission Software",
    "Admission Enquiry Management",
  ],
};

const relatedProducts = [
  { label: "College ERP", href: "/products/college-erp" },
  { label: "University ERP", href: "/products/university-erp" },
  { label: "School ERP", href: "/products/school-erp" },
  { label: "Fees Management", href: "/products/fees-management" },
];

export default function AdmissionManagementPage() {
  const jsonLd = [
    productJsonLd(admissionProduct),
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Products", href: "/products" },
      { name: admissionProduct.title, href: `/products/${admissionProduct.slug}` },
    ]),
    faqJsonLd(admissionContent.faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-navy-100 bg-gradient-to-b from-navy-50 to-white">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-primary-200/30 blur-[100px]" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-accent-200/20 blur-[80px]" />

        <div className="relative mx-auto max-w-4xl px-6 py-14 lg:py-20">
          <span className="inline-block w-fit rounded-full border border-primary-200 bg-primary-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-600">
            {admissionProduct.tagline}
          </span>
          <h1 className="mt-5">
            <span className="block text-balance text-[28px] font-semibold leading-[1.12] tracking-tight text-navy-900 sm:text-[34px] xl:text-[40px]">
              <span className="bg-gradient-to-br from-primary-600 to-primary-700 bg-clip-text font-extrabold text-transparent">Aveon</span>{" "}
              Admission Management System for Colleges, Universities &amp; Schools
            </span>
            <span aria-hidden className="mt-5 block h-1.5 w-20 rounded-full bg-gradient-to-r from-primary-600 to-accent-500" />
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-600">
            From the first enquiry to an enrolled student on one record: online and offline applications, certificate
            verification, online payment and one-step conversion from candidate to student.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact#demo"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgb(29_111_242_/_0.4)] transition hover:bg-primary-600 hover:to-primary-600"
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
      </section>

      <ModuleDeepContent {...admissionContent} />

      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900">Related Products</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {relatedProducts.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-full border border-navy-200 px-5 py-2.5 text-sm font-medium text-navy-800 hover:border-primary-400 hover:text-primary-600"
            >
              {p.label}
            </Link>
          ))}
        </div>
      </section>

      <RelatedGuides slugs={["what-is-campus-erp", "erp-migration-best-practices", "benefits-unified-campus-management"]} />
      <CTASection />
    </>
  );
}

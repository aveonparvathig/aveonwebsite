import type { Metadata } from "next";
import Link from "next/link";
import RelatedGuides from "@/components/blog/RelatedGuides";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Multi-Campus Management | Unified Platform",
  description: "Multi-campus management platform: centralised student records, admissions, academics and operations across every campus of a trust or university.",
  keywords: [
    "multi-campus university management",
    "distributed campus system",
    "multi-site university ERP",
    "centralized campus management",
    "multi-location student management",
  ],
};

export default function MultiCampusPage() {
  const benefits = [
    {
      title: "Centralized Student Records",
      description: "Single student database across all campuses. No data duplication or synchronization issues.",
    },
    {
      title: "Unified Admissions",
      description: "Process applications across multiple campuses from one platform. Streamline intake across locations.",
    },
    {
      title: "Consistent Academic Management",
      description: "Same academic processes, standards and quality across all campuses.",
    },
    {
      title: "Integrated Reporting",
      description: "Campus-wise and institution-wide reports. Consolidate metrics for institutional accreditation.",
    },
    {
      title: "Seamless Fee Management",
      description: "Unified fee structure, collections and accounting across all locations.",
    },
    {
      title: "Real-Time Visibility",
      description: "Dashboard view of all campuses. Monitor operations and performance in real-time.",
    },
  ];

  return (
    <div className="min-h-dvh bg-white">
      <BreadcrumbSchema
        trail={[
          { name: "Solutions", href: "/solutions" },
          { name: "Multi-Campus Management", href: "/solutions/multi-campus-management" },
        ]}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-[800px]">
            <span className="inline-block rounded-full bg-primary-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-700">
              Solution
            </span>
            <h1 className="mt-6 text-[clamp(36px,5vw,56px)] font-extrabold leading-tight text-navy-900">
              Multi-Campus University Management
            </h1>
            <p className="mt-6 text-lg text-navy-700">
              Unified platform for managing multiple campuses. Centralize student records, admissions, academics and operations across distributed locations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact#demo"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-6 py-3 font-bold text-white hover:bg-primary-600"
              >
                Request Demo
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-600 px-6 py-3 font-bold text-primary-600 hover:bg-primary-50"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 text-center">
            <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold text-navy-900">
              Benefits of Unified Multi-Campus Management
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-navy-900/10 p-6 hover:border-primary-600/30 hover:shadow-lg"
              >
                <h3 className="mb-3 font-bold text-navy-900">{benefit.title}</h3>
                <p className="text-sm text-navy-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How a multi-campus rollout works (no named client: none is approved for publication) */}
      <section className="bg-primary-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <h2 className="mb-8 text-[clamp(28px,4vw,40px)] font-extrabold text-navy-900">
            How a Multi-Campus Rollout Works
          </h2>
          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-bold text-navy-900">Where groups usually start</h3>
              <ul className="space-y-2 text-navy-700">
                <li>• Each campus runs its own system, or its own copy of one</li>
                <li>• No single student or staff record across the group</li>
                <li>• Admissions and fee rules differ from campus to campus</li>
                <li>• Group-level and accreditation reports are assembled by hand</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold text-navy-900">What changes with Aveon</h3>
              <ul className="space-y-2 text-navy-700">
                <li>✓ One database and one login for every campus</li>
                <li>✓ Group-wide rules, with campus-level settings where they genuinely differ</li>
                <li>✓ Consolidated dashboards for management, campus-wise drill-down for principals</li>
                <li>✓ NAAC and NBA data captured once and reported per campus or for the group</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 max-w-[800px] text-navy-700">
            Campuses are usually brought on one at a time, each following Aveon&apos;s four-week playbook: data
            migration, configuration, role-based training and a supervised go-live. Ask for references from
            multi-campus groups in your state when you book a demo.
          </p>
        </div>
      </section>

      <RelatedGuides slugs={["multi-campus-management-guide", "what-is-campus-erp", "erp-migration-best-practices"]} />

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[800px] px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-navy-900">
            Ready to Unify Your Multi-Campus Operations?
          </h2>
          <p className="mt-4 text-navy-700">
            Let us show you how Aveon can centralize your distributed institutions.
          </p>
          <Link
            href="/contact#demo"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-8 py-3.5 font-bold text-white hover:bg-primary-600"
          >
            Schedule a Demo
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HeroImage } from "@/components/ui/OptimizedImage";
import { faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import CTASection from "@/components/sections/CTASection";
import RelatedServices from "@/components/sections/RelatedServices";
import MobileAppContent, { mobileAppFaqs } from "@/components/sections/MobileAppContent";

export const metadata: Metadata = {
  title: "Mobile App Development in Coimbatore",
  description:
    "Mobile app development company in Coimbatore building Android, iOS and cross-platform apps: UI/UX design, API integration, testing, launch and support.",
  keywords: [
    "Mobile App Development",
    "Mobile App Development Company",
    "Mobile App Development Company in Coimbatore",
    "Mobile App Development Company in India",
    "Android App Development Company in Coimbatore",
    "iOS App Development Company in India",
    "Android App Development",
    "iOS App Development",
    "Cross Platform App Development",
    "Custom Mobile App Development",
    "Enterprise Mobile App Development",
    "Mobile App Design",
    "Mobile App Development Services",
    "Mobile App Development Cost in India",
    "AI Mobile App Development",
  ],
};

export default function MobileAppDevelopmentPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
    ]),
    serviceJsonLd({
      name: "Mobile App Development",
      slug: "mobile-app-development",
      serviceType: "Mobile application development",
      description: metadata.description as string,
    }),
    faqJsonLd(mobileAppFaqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-navy-900/8 bg-gradient-to-b from-[#f4f8ff] to-white">
        <div aria-hidden className="pointer-events-none absolute -right-28 -top-40 h-[480px] w-[480px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-accent-500/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-20">
          <div>
            <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-primary-700">
              Mobile App Development
            </span>
            <h1 className="mt-5 max-w-[880px] text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.04] text-navy-900">
              Custom Mobile App Development for the Digital-First Business.
            </h1>
            <p className="mt-5 max-w-[620px] text-[17.5px] leading-[1.7] text-navy-700">
              Build powerful Android, iOS and cross-platform applications that connect your customers, employees and
              business processes, from UI/UX design and development to API integration, AI, testing and launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact#demo"
                className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-7.5 py-4 text-[15px] font-bold text-white shadow-[0_18px_40px_-14px_rgb(29_111_242_/_0.85)] transition-all hover:-translate-y-0.5 hover:bg-primary-600"
              >
                Start Your App Project
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center whitespace-nowrap rounded-full border border-navy-900/12 bg-white px-7.5 py-4 text-[15px] font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:border-primary-600 hover:text-primary-600"
              >
                Request a Free Consultation
              </Link>
            </div>
          </div>
          <HeroImage
            src="/products/mobile-app-team2.webp"
            alt="Mobile App Development"
            width={1179}
            height={722}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 50vw"
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <MobileAppContent />

      <RelatedServices current="/services/mobile-app-development" />

      <CTASection />
    </>
  );
}

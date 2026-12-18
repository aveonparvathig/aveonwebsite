import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import AboutIllustration from "@/components/sections/AboutIllustration";

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-6 sm:px-6 sm:pb-8 lg:px-10 lg:pt-14 lg:pb-8">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-15">
        <div>
          <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-primary-700">
            About Aveon
          </span>

          <h2 className="mt-5 max-w-[520px] text-[clamp(28px,3.6vw,44px)] font-extrabold leading-tight text-navy-900">
            Building Technology That Works for Business
          </h2>

          <p className="mt-4.5 max-w-[520px] text-[17px] leading-[1.72] text-navy-700">
            {/* A plain "who we are" statement that a search or AI answer can
                quote. Every figure comes from siteConfig; add no new claims. */}
            Aveon Infotech is a software company in Coimbatore, India, founded in{" "}
            {siteConfig.stats.foundedYear}. It builds{" "}
            <Link href="/products/college-erp" className="font-semibold text-primary-600 hover:underline">
              campus ERP software for colleges
            </Link>{" "}
            and{" "}
            <Link href="/products/university-erp" className="font-semibold text-primary-600 hover:underline">
              university ERP
            </Link>
            . Its {siteConfig.stats.products} products are used by {siteConfig.stats.institutions} institutions
            across India to run admissions, exams, fees, HR, hostel and NAAC reporting on one database.
          </p>
          <p className="mt-3 max-w-[520px] text-[17px] leading-[1.72] text-navy-700">
            Our platforms are engineered to enterprise security and reliability standards, bringing consistent quality to every solution we build.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-6.5 py-3.5 text-[14.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600"
          >
            About Aveon
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute inset-[8%_6%_6%_8%] rounded-[30px] bg-gradient-to-br from-primary-600/28 to-accent-500/20 blur-[34px]" />
          <div className="relative overflow-hidden rounded-3xl border border-navy-900/7 bg-gradient-to-b from-[#f4f8ff] to-white shadow-[0_34px_70px_-28px_rgb(16_26_51_/_0.4)]">
            <AboutIllustration className="block aspect-[600/410] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

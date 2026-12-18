import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HeroImage } from "@/components/ui/OptimizedImage";
import { faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import CTASection from "@/components/sections/CTASection";
import RelatedServices from "@/components/sections/RelatedServices";
import WarehouseContent, { warehouseFaqs } from "@/components/sections/WarehouseContent";

export const metadata: Metadata = {
  title: "Warehouse Management Software (WMS) India",
  description:
    "Warehouse management software for logistics, distribution and manufacturing in India: real-time inventory, picking and packing, and multi-warehouse control.",
  keywords: [
    "Warehouse Management System",
    "Warehouse Management Software",
    "Warehouse Management Software India",
    "WMS Software",
    "WMS Software for Logistics Companies",
    "3PL Warehouse Management Software",
    "Warehouse Management Software for Distributors",
    "Warehouse Automation Software",
    "Inventory Management System",
    "Warehouse ERP Software",
    "Multi-Warehouse Management System",
    "Multi-Warehouse Inventory Management",
    "GST Compliant Warehouse Software",
    "Tally Integrated Warehouse Software",
    "Cloud Warehouse Management",
    "AI Warehouse Automation",
    "Order Fulfilment Software",
    "RFID Warehouse System",
  ],
};

export default function WarehouseManagementPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Warehouse Management System", href: "/services/warehouse-management-system" },
    ]),
    serviceJsonLd({
      name: "Warehouse Management System",
      slug: "warehouse-management-system",
      serviceType: "Warehouse management software",
      description: metadata.description as string,
    }),
    faqJsonLd(warehouseFaqs),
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
              Warehouse Management System
            </span>
            <h1 className="mt-5 max-w-[880px] text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.04] text-navy-900">
              Warehouse Management System (WMS) for Growing Operations.
            </h1>
            <p className="mt-5 max-w-[620px] text-[17.5px] leading-[1.7] text-navy-700">
              Organise warehouse operations on one centralized platform, from receiving and put-away to inventory,
              picking, packing, dispatch, transfers and returns, across multiple warehouses.
            </p>
            <p className="mt-4 max-w-[620px] text-[14px] leading-[1.6] text-navy-500">
              Built for logistics, distribution and manufacturing teams, trusted by Coimbatore logistics operator
              Excel Logistics.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact#demo"
                className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-br from-primary-600 to-primary-700 hover:to-primary-600 px-7.5 py-4 text-[15px] font-bold text-white shadow-[0_18px_40px_-14px_rgb(29_111_242_/_0.85)] transition-all hover:-translate-y-0.5 hover:bg-primary-600"
              >
                Request a Demo
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center whitespace-nowrap rounded-full border border-navy-900/12 bg-white px-7.5 py-4 text-[15px] font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:border-primary-600 hover:text-primary-600"
              >
                Talk to a WMS Expert
              </Link>
            </div>
          </div>
          <HeroImage
            src="/products/warehouse-team3.webp"
            alt="Warehouse Management System dashboard"
            width={1076}
            height={736}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 50vw"
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <WarehouseContent />

      <RelatedServices current="/services/warehouse-management-system" />

      <CTASection />
    </>
  );
}

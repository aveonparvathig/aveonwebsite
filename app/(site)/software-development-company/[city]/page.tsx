import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/sections/CTASection";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { siteConfig } from "@/lib/constants";
import { CITIES_DATA, citySlugs, cityPath, type CityService } from "@/lib/data/cities";

type CityPageProps = { params: Promise<{ city: string }> };

// Only cities with real project details are built; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return citySlugs.map((city) => ({ city }));
}

function getCity(slug: string) {
  return citySlugs.includes(slug) ? CITIES_DATA[slug] : undefined;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  return {
    title: `Software Development Company in ${city.name}`,
    description: `Custom software, web applications and mobile apps for ${city.name} businesses, built by Aveon's development team in Coimbatore. Building software since ${siteConfig.stats.foundedYear}.`,
  };
}

const SERVICES: { key: CityService; title: string; href: string; text: string }[] = [
  {
    key: "software",
    title: "Software development",
    href: "/services",
    text: "Business software designed, developed, tested and supported by one team, from a requirement study to go-live.",
  },
  {
    key: "mobile",
    title: "Mobile app development",
    href: "/services/mobile-app-development",
    text: "Android, iOS and cross-platform apps for customers, field staff and internal teams, connected to the systems you already use.",
  },
  {
    key: "custom",
    title: "Custom software development",
    href: "/services/custom-software-development",
    text: "Software built around your own process when packaged products do not fit, including upgrades to older applications.",
  },
];

const serviceTitle = (key: CityService) => SERVICES.find((s) => s.key === key)?.title ?? "";

const container = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10";
const h2 = "text-3xl font-bold text-navy-900 sm:text-4xl";
const lead = "mt-4 max-w-[720px] text-[16.5px] leading-relaxed text-navy-700";

function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

export default async function CitySoftwarePage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const { location } = siteConfig;
  const telHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;
  const path = cityPath(slug);

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: city.name, href: path },
    ]),
    {
      ...serviceJsonLd({
        name: `Software Development for ${city.name} Businesses`,
        slug: "",
        serviceType: "Software development",
        description: city.intro,
      }),
      url: `${siteConfig.url}${path}`,
      areaServed: { "@type": "City", name: city.name },
    },
    ...(city.faqs.length ? [faqJsonLd(city.faqs)] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-navy-900/8 bg-gradient-to-b from-[#f4f8ff] to-white">
        <div aria-hidden className="pointer-events-none absolute -right-28 -top-40 h-[480px] w-[480px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div className={`relative py-14 lg:py-20 ${container}`}>
          <h1 className="max-w-[880px] text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.04] text-navy-900">
            Software Development Company for {city.name} Businesses
          </h1>
          <p className="mt-5 max-w-[680px] text-[17.5px] leading-[1.7] text-navy-700">{city.intro}</p>
          <p className="mt-3 max-w-[680px] text-[15.5px] leading-relaxed text-navy-600">
            Our team works from {location.locality}, {location.region}, and has been building software since{" "}
            {siteConfig.stats.foundedYear}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/contact#demo"
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-accent-500 px-7.5 py-4 text-[15px] font-bold text-white shadow-[0_18px_40px_-14px_rgb(249_115_22_/_0.8)] transition-all hover:-translate-y-0.5 hover:bg-accent-600"
            >
              Discuss Your Project
              <Arrow className="h-4 w-4" />
            </Link>
            <a
              href={telHref}
              className="inline-flex items-center whitespace-nowrap rounded-full border border-navy-900/12 bg-white px-7.5 py-4 text-[15px] font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:border-primary-600 hover:text-primary-600"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`py-14 lg:py-18 ${container}`}>
        <h2 className={h2}>What we build for {city.name} clients</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.key}
              href={s.href}
              className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-card transition hover:-translate-y-0.5 hover:border-primary-300"
            >
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-primary-700">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy-700">{s.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-600">
                Learn more
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="border-y border-navy-100 bg-navy-50">
        <div className={`py-14 lg:py-18 ${container}`}>
          <h2 className={h2}>Work for clients in {city.name}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {city.projects.map((p) => (
              <article key={`${p.client}-${p.year}`} className="rounded-2xl border border-navy-100 bg-white p-7">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-primary-700">
                  {serviceTitle(p.service)} · {p.year}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{p.client}</h3>
                <p className="mt-1 text-[14px] font-semibold text-navy-600">{p.sector}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-700">{p.built}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries and how we work */}
      <section className={`grid gap-12 py-14 lg:grid-cols-2 lg:gap-16 lg:py-18 ${container}`}>
        {city.industries.length > 0 && (
          <div>
            <h2 className={h2}>Industries we serve in {city.name}</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {city.industries.map((i) => (
                <li key={i} className="rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-[14px] font-semibold text-navy-900">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2 className={h2}>How we work with {city.name} clients</h2>
          <p className={lead}>{city.howWeWork}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-navy-700">
            See{" "}
            <Link href="/services" className="font-semibold text-primary-600 hover:underline">
              how a project runs
            </Link>
            , from the first meeting to go-live.
          </p>
        </div>
      </section>

      {/* FAQ */}
      {city.faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-12 sm:py-14">
          <h2 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
            Software Development for {city.name}: FAQs
          </h2>
          <div className="mt-10 space-y-3">
            {city.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-navy-100 bg-navy-50 p-6 shadow-card [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-navy-900 group-open:text-primary-700">{faq.question}</h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-navy-200 text-navy-500 transition group-open:rotate-180 group-open:border-primary-600 group-open:bg-primary-600 group-open:text-white">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <CTASection
        title={`Planning software for your ${city.name} business?`}
        text="Tell us what you need built. The first consultation is free, and our team replies within one business day."
        primaryLabel="Discuss Your Project"
      />
    </>
  );
}

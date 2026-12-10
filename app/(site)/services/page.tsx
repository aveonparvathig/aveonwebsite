import type { Metadata } from "next";
import Link from "next/link";
import { HeroImage } from "@/components/ui/OptimizedImage";
import { services } from "@/lib/data/services";
import CTASection from "@/components/sections/CTASection";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { siteConfig } from "@/lib/constants";
import { CITIES_DATA, citySlugs, cityPath } from "@/lib/data/cities";

// Target search: "software development company in coimbatore".
// Do not add prices, delivery times, savings figures, certifications or client
// names here unless the owner has confirmed them.

const { location, stats } = siteConfig;

export const metadata: Metadata = {
  title: "Software Development Company in Coimbatore",
  description: `Software development company in Coimbatore building custom software, web and mobile apps and AI automation since ${stats.foundedYear}. Office near Hope College.`,
};

/** Service page path and the longer copy shown on this page, by service slug. */
const serviceDetails: Record<string, { href: string; linkLabel: string; detail: string }> = {
  "custom-software-development": {
    href: "/services/custom-software-development",
    linkLabel: "Custom software development",
    detail:
      "For work that packaged software does not fit: business management systems, customer portals, SaaS products and upgrades to applications you have outgrown. We study the process first, then design the screens, data and integrations around it.",
  },
  "mobile-app-development": {
    href: "/services/mobile-app-development",
    linkLabel: "Mobile app development",
    detail:
      "Android, iOS and cross-platform apps for customers, field staff and internal teams. Apps can include OTP login, notifications, maps, payments and approvals, and connect to the software you already run.",
  },
  "process-automation": {
    href: "/services/ai-process-automation",
    linkLabel: "AI process automation",
    detail:
      "Approvals, document handling, data entry and routine reports moved out of email and spreadsheets into a tracked workflow, with AI used for the steps where it helps.",
  },
  "order-management-system": {
    href: "/services/order-management-system",
    linkLabel: "Order management system",
    detail:
      "One place to follow an order from quotation and confirmation to dispatch, invoicing and returns. It connects with your inventory, ERP, CRM and accounting software.",
  },
  "warehouse-management-system": {
    href: "/services/warehouse-management-system",
    linkLabel: "Warehouse management system",
    detail:
      "Receiving, put-away, picking, packing and dispatch across one or many warehouses, with stock tracked down to the zone, rack and bin.",
  },
  "offshore-team": {
    href: "/services/offshore-team",
    linkLabel: "Offshore development team",
    detail:
      "Developers and testers in Coimbatore who work as part of your own team, using your tools, your backlog and your review process.",
  },
};

const serviceOrder = Object.keys(serviceDetails);
const orderedServices = [...services].sort(
  (a, b) => serviceOrder.indexOf(a.slug) - serviceOrder.indexOf(b.slug),
);

const processSteps = [
  {
    title: "Study the requirement",
    text: "We sit with the people who do the work, at your office if you are in or around Coimbatore, and write down how the process runs today and what has to change.",
  },
  {
    title: "Agree the scope",
    text: "You get the features, integrations, approach and estimate in writing, so both sides know what is included before development starts.",
  },
  {
    title: "Design the screens and data",
    text: "User flows, screen designs and the data model are reviewed with you while changes are still easy to make.",
  },
  {
    title: "Build in short cycles",
    text: "Features are developed and shown to you in stages. You see working software during the project and can correct the direction early.",
  },
  {
    title: "Test with your team",
    text: "We test the functions, integrations and performance, then your own users try the system with realistic work before it goes live.",
  },
  {
    title: "Go live and support",
    text: "We move your data, train your staff and stay available after launch for fixes, changes and new features.",
  },
];

const industries = [
  {
    title: "Education",
    text: `Our largest area of work. Aveon's own campus ERP covers admissions, fees, examinations and accreditation at ${stats.institutions} institutions.`,
    href: "/products/college-erp",
    linkLabel: "See the college ERP",
  },
  {
    title: "Logistics and 3PL",
    text: "Warehouse and order systems for operators who handle stock for many customers. Coimbatore logistics operator Excel Logistics is a client.",
    href: "/services/warehouse-management-system",
    linkLabel: "See warehouse software",
  },
  {
    title: "Wholesale and distribution",
    text: "Orders, stock, dispatch and returns in one flow, so sales and warehouse teams work from the same numbers.",
    href: "/services/order-management-system",
    linkLabel: "See order software",
  },
  {
    title: "Manufacturing",
    text: "Software for stores, material movement, approvals and reporting, connected to the ERP or accounting package already in use.",
    href: "/services/custom-software-development",
    linkLabel: "See custom software",
  },
  {
    title: "Retail and e-commerce",
    text: "Customer apps, online ordering and stock visibility across shops, warehouses and online channels.",
    href: "/services/mobile-app-development",
    linkLabel: "See mobile apps",
  },
];

// As listed on /services/custom-software-development.
const technologies = [
  { area: "Web", items: "React, Next.js, Angular, TypeScript" },
  { area: "Backend", items: ".NET, Node.js, PHP, Laravel, Python" },
  { area: "Mobile", items: "Flutter, React Native, Android, iOS" },
  { area: "Database", items: "SQL Server, MySQL, PostgreSQL, MongoDB" },
  { area: "Cloud", items: "AWS, Azure, Google Cloud, Docker" },
  { area: "Integration", items: "REST APIs, payment gateways, ERP and CRM systems" },
];

const engagementModels = [
  {
    title: "Fixed scope",
    text: "For projects where the requirement is clear. Scope and cost are agreed before work starts.",
  },
  {
    title: "Time and material",
    text: "For products that will change as you learn from users. You pay for the work done and set priorities as you go.",
  },
  {
    title: "Dedicated team",
    text: "For continuous development. Our engineers work only on your product, alongside your own people.",
  },
];

const questionsToAsk = [
  {
    question: "Who will work on my project?",
    why: "Ask to meet the project lead, not only the sales contact.",
  },
  {
    question: "Can I see software you have running today?",
    why: "A live system used every day tells you more than a presentation.",
  },
  {
    question: "Who owns the source code and the data?",
    why: "Get the answer in the agreement before you pay an advance.",
  },
  {
    question: "What happens after go-live?",
    why: "Ask who answers the phone, what is covered and what is charged.",
  },
  {
    question: "How are changes handled?",
    why: "Requirements do change. Agree how each change is estimated and approved.",
  },
];

const servicesFaqs = [
  {
    question: "What does Aveon do as a software development company in Coimbatore?",
    answer:
      "Aveon builds custom software, web applications, Android and iOS apps, AI process automation, and order and warehouse management systems. We also provide dedicated offshore development teams, and we make our own campus ERP products for colleges, universities and schools.",
  },
  {
    question: "Where is your office in Coimbatore?",
    answer: `Our office is at ${siteConfig.address}. It is open ${location.hours.label}. Please call ${siteConfig.phone} before you visit so the right person is available.`,
  },
  {
    question: "Do you work only with colleges and schools?",
    answer:
      "No. Education is our largest area, but the same engineering team builds software for logistics, distribution, manufacturing, retail and other businesses.",
  },
  {
    question: "Do you work with clients outside Coimbatore?",
    answer:
      "Yes. We deliver to clients across India and overseas. Local clients get on-site meetings; remote clients work with us over video, shared tooling and a named project lead.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "It depends on the features, the integrations and the number of user roles, so we give an estimate after a short requirement study. You can work with us on a fixed-scope, time-and-material or dedicated-team basis. The first consultation is free.",
  },
  {
    question: "Can you improve software we already use?",
    answer:
      "Yes. We can redesign, extend or migrate an existing application, or connect it to other systems. We review the current application first and tell you whether improving it or rebuilding it makes more sense.",
  },
  {
    question: "Will new software work with our existing systems?",
    answer:
      "In most cases, yes. We integrate with ERP, CRM and accounting systems, payment gateways, databases and third-party APIs. We check what access each system allows during the requirement study.",
  },
];

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
  ]),
  {
    ...serviceJsonLd({
      name: "Software Development in Coimbatore",
      slug: "",
      serviceType: "Software development",
      description: metadata.description as string,
    }),
    url: `${siteConfig.url}/services`,
    areaServed: [
      { "@type": "City", name: "Coimbatore" },
      { "@type": "Country", name: "India" },
    ],
  },
  faqJsonLd(servicesFaqs),
];

const telHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${location.legalName}, ${location.streetAddress}, ${location.locality} ${location.postalCode}`,
)}&z=16&output=embed`;

const container = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10";
const h2 = "text-3xl font-bold text-navy-900 sm:text-4xl";
const lead = "mt-4 max-w-[720px] text-[16.5px] leading-relaxed text-navy-700";
const textLink =
  "inline-flex items-center gap-2 text-sm font-bold text-primary-600 transition hover:gap-2.5";

function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-navy-900/8 bg-gradient-to-b from-[#f4f8ff] to-white">
        <div aria-hidden className="pointer-events-none absolute -right-28 -top-40 h-[480px] w-[480px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-accent-500/15 blur-[120px]" />

        <div className={`relative grid items-center gap-8 py-14 lg:grid-cols-2 lg:gap-12 lg:py-20 ${container}`}>
          <div>
            <h1 className="max-w-[800px] text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.04] text-navy-900">
              Software Development Company in Coimbatore
            </h1>
            <p className="mt-5 max-w-[600px] text-[17.5px] leading-[1.7] text-navy-700">
              Aveon builds custom software, web and mobile apps, and AI automation around the way you
              work. We have been developing software in Coimbatore since {stats.foundedYear}, for local
              businesses and for clients across India and abroad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact#demo"
                className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-accent-500 px-7.5 py-4 text-[15px] font-bold text-white shadow-[0_18px_40px_-14px_rgb(249_115_22_/_0.8)] transition-all hover:-translate-y-0.5 hover:bg-accent-600"
              >
                Talk to an Engineer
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
          <HeroImage
            src="/products/custom-software-team.webp"
            alt="Software developers working together at a desk"
            width={1248}
            height={848}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 50vw"
            className="w-full rounded-2xl object-contain"
          />
        </div>
      </section>

      {/* Services */}
      <section className={`py-14 lg:py-18 ${container}`}>
        <h2 className={h2}>Our software development services</h2>
        <p className={lead}>
          Some clients come to us with a full specification, others with a spreadsheet that has grown too
          big. These are the six kinds of work we take on.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {orderedServices.map((service) => {
            const extra = serviceDetails[service.slug];
            return (
              <div
                key={service.slug}
                className="flex flex-col rounded-[26px] border border-navy-900/8 bg-white p-7 shadow-card"
              >
                <span className="flex h-13 w-13 items-center justify-center rounded-[18px] bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d={service.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-[21px] font-extrabold text-navy-900">{service.title}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-[1.72] text-navy-700">
                  {extra?.detail ?? service.text}
                </p>
                {extra && (
                  <Link href={extra.href} className={`mt-4 ${textLink}`}>
                    {extra.linkLabel}
                    <Arrow />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-navy-100 bg-navy-50">
        <div className={`grid gap-10 py-14 lg:grid-cols-2 lg:items-center ${container}`}>
          <div>
            <h2 className={h2}>Software that people use every working day</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-navy-700">
              We do not only build software and hand it over. Aveon designs, runs and supports its own
              campus ERP, which colleges and universities depend on for admissions, fee collection,
              examinations and payroll. Keeping a system like that working through admission season and
              results day teaches a team what reliable software needs.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-navy-700">
              The same engineers work on custom projects for businesses.
            </p>
            <Link href="/products" className={`mt-6 ${textLink}`}>
              See the products we have built
              <Arrow />
            </Link>
          </div>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {[
              { v: String(stats.foundedYear), l: "Building software in Coimbatore since" },
              { v: stats.institutions, l: "Institutions using Aveon software" },
              { v: stats.students, l: "Students on our platform" },
              { v: String(stats.products), l: "Products designed and supported in-house" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col-reverse justify-end border-t-2 border-primary-600 pt-4">
                <dt className="mt-1 text-[15px] text-navy-700">{s.l}</dt>
                <dd className="text-4xl font-extrabold text-navy-900">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Process */}
      <section className={`py-14 lg:py-18 ${container}`}>
        <h2 className={h2}>How a project runs, from first meeting to go-live</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden className="text-lg font-extrabold text-accent-700">{i + 1}</span>
              <h3 className="mt-1 text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.72] text-navy-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Industries */}
      <section className="border-y border-navy-100 bg-navy-50">
        <div className={`py-14 ${container}`}>
          <h2 className={h2}>Industries we build software for</h2>
          <div className="mt-8 divide-y divide-navy-200 border-y border-navy-200">
            {industries.map((item) => (
              <div key={item.title} className="grid gap-2 py-5 md:grid-cols-[240px_1fr_auto] md:items-baseline md:gap-8">
                <h3 className="text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="text-[15.5px] leading-relaxed text-navy-700">{item.text}</p>
                <Link href={item.href} className={`whitespace-nowrap ${textLink}`}>
                  {item.linkLabel}
                  <Arrow />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology and engagement */}
      <section className={`grid gap-12 py-14 lg:grid-cols-2 lg:gap-16 lg:py-18 ${container}`}>
        <div>
          <h2 className={h2}>Technologies we work with</h2>
          <p className={lead}>
            We choose the technology after the requirement is clear, and prefer tools your own team can
            maintain later.
          </p>
          <dl className="mt-6 divide-y divide-navy-100 border-y border-navy-100">
            {technologies.map((t) => (
              <div key={t.area} className="grid grid-cols-[104px_1fr] gap-4 py-3.5 text-[15px]">
                <dt className="font-bold text-navy-900">{t.area}</dt>
                <dd className="text-navy-700">{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className={h2}>Three ways to work with us</h2>
          <p className={lead}>
            The right model depends on how settled your requirement is. We will suggest one after the
            first discussion.
          </p>
          <div className="mt-6 space-y-6">
            {engagementModels.map((m) => (
              <div key={m.title}>
                <h3 className="text-lg font-bold text-navy-900">{m.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.72] text-navy-700">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer guidance */}
      <section className="border-y border-navy-100 bg-navy-50">
        <div className={`grid gap-8 py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 ${container}`}>
          <div>
            <h2 className={h2}>How to choose a software company in Coimbatore</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-navy-700">
              Coimbatore has many software companies, and their websites look alike. Put these five
              questions to every company on your list, including us.
            </p>
          </div>
          <ul className="divide-y divide-navy-200 border-y border-navy-200">
            {questionsToAsk.map((q) => (
              <li key={q.question} className="py-4">
                <p className="font-bold text-navy-900">{q.question}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-navy-700">{q.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Office */}
      <section className={`grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:py-18 ${container}`}>
        <div>
          <h2 className={h2}>Visit our Coimbatore office</h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-navy-700">
            We are near Hope College, off Kamarajar Road. Bring your current forms, reports or
            spreadsheets along; they are the quickest way to explain what you need.
          </p>
          <address className="mt-6 text-[16px] not-italic leading-relaxed text-navy-700">
            <strong className="block text-navy-900">{location.legalName}</strong>
            {location.streetAddress}
            <br />
            {location.locality}, {location.region} {location.postalCode}
            <br />
            <a href={telHref} className="font-semibold text-primary-600 hover:underline">
              {siteConfig.phone}
            </a>
          </address>
          <p className="mt-3 text-[15px] text-navy-700">{location.hours.label}</p>
          <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className={`mt-6 ${textLink}`}>
            Open in Google Maps
            <Arrow />
          </a>
        </div>
        <iframe
          src={mapEmbedUrl}
          title="Map showing the Aveon Infotech office in Coimbatore"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[360px] w-full rounded-2xl border border-navy-100"
        />
      </section>

      {/* Other cities: shown only once a city page is published */}
      {citySlugs.length > 0 && (
        <section className="border-y border-navy-100 bg-navy-50">
          <div className={`py-12 ${container}`}>
            <h2 className={h2}>Clients across India</h2>
            <p className={lead}>
              We also build software for businesses outside Coimbatore. See our work in:
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {citySlugs.map((slug) => (
                <li key={slug}>
                  <Link href={cityPath(slug)} className={textLink}>
                    Software development in {CITIES_DATA[slug].name}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-12 sm:py-14">
        <h2 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
          Software Development in Coimbatore: FAQs
        </h2>
        <div className="mt-10 space-y-3">
          {servicesFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-navy-100 bg-navy-50 p-6 shadow-card [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-navy-900 group-open:text-primary-700">
                  {faq.question}
                </h3>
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

      <CTASection
        title="Have a project in mind?"
        text="Tell us what you need built. The first consultation is free, and our team replies within one business day."
        primaryLabel="Discuss Your Project"
      />
    </>
  );
}

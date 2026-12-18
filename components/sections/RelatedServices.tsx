import Link from "next/link";
import { services } from "@/lib/data/services";

/** The services data uses "process-automation"; its page lives at this path. */
const pathFor = (slug: string) =>
  slug === "process-automation" ? "/services/ai-process-automation" : `/services/${slug}`;

/**
 * Links from one service page to the other five and to the services overview.
 * The wording comes from lib/data/services.ts, so it adds no new claims.
 */
export default function RelatedServices({ current }: { current: string }) {
  const others = services.filter((s) => pathFor(s.slug) !== current);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-10">
        <h2 className="text-[clamp(24px,3vw,32px)] font-extrabold text-navy-900">Related services</h2>
        <p className="mt-2 max-w-[680px] text-[15px] leading-relaxed text-navy-700">
          Most projects touch more than one of these. See how each one works, or read the{" "}
          <Link href="/services" className="font-semibold text-primary-600 hover:underline">
            overview of our software development services
          </Link>
          .
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={pathFor(s.slug)}
                className="block h-full rounded-2xl border border-navy-900/10 p-5 transition-colors hover:border-primary-300"
              >
                <span className="text-[16px] font-extrabold text-navy-900">{s.title}</span>
                <span className="mt-1.5 block text-[14.5px] leading-relaxed text-navy-700">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

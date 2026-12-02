import Link from "next/link";

export type ModuleFaq = { question: string; answer: string };

export type ModuleDeepContentProps = {
  /** Answer-first intro: what the module is, in two or three sentences. */
  introTitle: string;
  intro: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  featuresTitle: string;
  features: { title: string; text: string }[];
  rolesTitle: string;
  roles: { role: string; text: string }[];
  connectedTitle: string;
  connected: { label: string; href: string; text: string }[];
  faqs: ModuleFaq[];
};

/** Long-form module page body: intro, process, features, roles, connected modules and FAQs. */
export default function ModuleDeepContent(p: ModuleDeepContentProps) {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{p.introTitle}</h2>
        {p.intro.map((para) => (
          <p key={para.slice(0, 40)} className="mt-4 text-[17px] leading-[1.75] text-navy-700">
            {para}
          </p>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{p.stepsTitle}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-navy-100 bg-white p-5 shadow-card">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-600">Step {i + 1}</span>
              <h3 className="mt-1.5 text-base font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{p.featuresTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <div key={f.title} className="rounded-xl border border-navy-100 bg-white p-5 shadow-card">
              <h3 className="text-base font-bold text-navy-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{p.rolesTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.roles.map((r) => (
            <div key={r.role} className="rounded-xl bg-navy-50 p-5">
              <h3 className="text-base font-bold text-navy-900">{r.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{p.connectedTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.connected.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="block rounded-xl border border-navy-100 bg-white p-5 shadow-card transition-colors hover:border-primary-400"
            >
              <span className="text-base font-bold text-primary-600">{c.label} &rarr;</span>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-navy-100 rounded-xl border border-navy-100 bg-white">
          {p.faqs.map((f) => (
            <details key={f.question} className="group p-5">
              <summary className="cursor-pointer list-none text-base font-semibold text-navy-900">
                {f.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-navy-700">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

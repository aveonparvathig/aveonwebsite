import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import CTASection from "@/components/sections/CTASection";
import { fetchOrFallback } from "@/lib/sanity";
import { postBySlugQuery } from "@/lib/queries";
import { posts, getPost, type Post } from "@/lib/data/posts";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

type SanityPost = Omit<Post, "paragraphs"> & {
  paragraphs?: string[];
  content?: unknown[];
};

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

async function loadPost(slug: string): Promise<SanityPost | undefined> {
  return fetchOrFallback<SanityPost | undefined>(
    postBySlugQuery,
    getPost(slug),
    { slug },
  );
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return {};
  const local = getPost(slug);
  // Posts with a long-form body in the repo use the repo's excerpt too.
  return { title: local?.seoTitle ?? post.title, description: local?.sections ? local.excerpt : post.excerpt };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) notFound();

  // A long-form body kept in the repo wins over the CMS copy of the same post.
  const local = getPost(slug);
  const longForm = local?.sections ? local : undefined;
  const author = longForm?.author ?? post.author;
  const excerpt = longForm?.excerpt ?? post.excerpt;

  const jsonLd = [
    articleJsonLd({
      title: post.title,
      excerpt,
      slug: post.slug,
      publishedAt: post.publishedAt,
      dateModified: longForm?.updatedAt ?? post.publishedAt,
      author,
    }),
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Blog", href: "/blog" },
      { name: post.title, href: `/blog/${post.slug}` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <Link
          href="/blog"
          className="text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          ← All posts
        </Link>
        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-navy-500">
          {author} · {formatDate(post.publishedAt)}
          {longForm?.updatedAt && <> · Updated {formatDate(longForm.updatedAt)}</>}
        </p>

        <div className="prose-lg mt-10 space-y-5 leading-relaxed text-navy-700">
          {longForm ? (
            <>
              {longForm.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {longForm.sections!.map((s) => (
                <section key={s.heading} className="space-y-4 pt-4">
                  <h2 className="text-2xl font-bold leading-snug text-navy-900">{s.heading}</h2>
                  {s.paragraphs?.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {s.list && (
                    <ul className="list-disc space-y-2.5 pl-6 marker:text-primary-600">
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              {longForm.related && (
                <section className="space-y-3 pt-4">
                  <h2 className="text-2xl font-bold leading-snug text-navy-900">Related reading</h2>
                  <ul className="list-disc space-y-2 pl-6 marker:text-primary-600">
                    {longForm.related.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="font-semibold text-primary-600 hover:text-primary-700">
                          {r.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          ) : post.content ? (
            /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
            <PortableText value={post.content as any} />
          ) : (
            post.paragraphs?.map((p, i) => <p key={i}>{p}</p>)
          )}
        </div>
      </article>

      <CTASection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { articles, findArticle, type Block } from "@/content/blog";
import { Photo } from "@/components/Photo";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ArticleCard, formatDate } from "@/components/inner/ArticleCard";
import { CtaBand } from "@/components/inner/CtaBand";
import { FaqList } from "@/components/services/shared";
import { ProposalButton } from "@/components/ProposalButton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = findArticle((await params).slug);
  if (!a) return {};
  const path = `/blog/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: path },
    openGraph: { type: "article", title: a.title, description: a.description, url: path, publishedTime: a.published },
  };
}

function Body({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    if (b.type === "h2")
      return (
        <h2 key={i} id={b.id} className="mt-14 scroll-mt-28 font-display text-3xl leading-tight font-bold first:mt-0 sm:text-4xl">
          {b.text}
        </h2>
      );
    if (b.type === "ul")
      return (
        <ul key={i} className="mt-5 space-y-3">
          {b.items.map((li) => (
            <li key={li} className="flex gap-3 text-lg leading-relaxed text-paper/80">
              <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-brand" />
              {li}
            </li>
          ))}
        </ul>
      );
    if (b.type === "callout")
      return (
        <p key={i} className="mt-8 rounded-2xl border-l-4 border-brand bg-brand/10 p-6 text-lg leading-relaxed font-medium">
          {b.text}
        </p>
      );
    return (
      <p key={i} className="mt-5 text-lg leading-relaxed text-paper/80">
        {b.text}
      </p>
    );
  });
}

export default async function ArticlePage({ params }: Props) {
  const a = findArticle((await params).slug);
  if (!a) notFound();
  const url = `${site.url}/blog/${a.slug}`;
  const toc = a.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const others = articles.filter((x) => x.slug !== a.slug);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);

  return (
    <>
      <article aria-labelledby="article-title">
        <header className="pt-32 pb-12 sm:pt-40">
          <div className="container-x max-w-5xl!">
            <Breadcrumbs items={[{ name: "Blogs", href: "/blog" }, { name: a.title, href: `/blog/${a.slug}` }]} />
            <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-dim">
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{a.category}</span>
              <time dateTime={a.published}>{formatDate(a.published)}</time>
              <span aria-hidden="true">·</span>
              {a.readMinutes} min read
            </p>
            <h1 id="article-title" className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {a.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-dim">{a.description}</p>
          </div>
        </header>

        <div className="container-x">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-hairline bg-card">
            <Photo id={a.photo} alt={a.photoAlt} sizes="100vw" priority />
          </div>
        </div>

        <div className="container-x grid gap-12 py-13 md:py-16 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="In this article">
              <p className="text-sm font-bold tracking-wide uppercase">In this article</p>
              <ol className="mt-4 space-y-1 text-sm">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="block rounded-lg py-1.5 text-dim transition hover:text-paper">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-8 hidden rounded-2xl border border-hairline bg-[#212121] p-6 lg:block">
              <p className="font-display text-lg font-bold">Need help with this?</p>
              <p className="mt-2 text-sm leading-relaxed text-dim">Get a free proposal from our team.</p>
              <ProposalButton className="btn-primary mt-5 w-full justify-center px-5! py-2.5!">Request Proposal</ProposalButton>
            </div>
          </aside>

          <div className="max-w-3xl">
            <section aria-label="Short answer" className="rounded-[1.75rem] border border-hairline bg-[#212121] p-6 sm:p-8">
              <p className="text-sm font-bold tracking-wide text-brand uppercase">Short answer</p>
              <p className="mt-3 text-lg leading-relaxed">{a.summary}</p>
            </section>

            <div className="mt-14">
              <Body blocks={a.body} />
            </div>

            <section aria-labelledby="article-faq" className="mt-16">
              <h2 id="article-faq" className="mb-4 font-display text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
              <FaqList faqs={a.faqs} variant="lines" />
            </section>

            <aside aria-label="Related services" className="mt-14 rounded-[1.75rem] border border-hairline p-6 sm:p-8">
              <p className="font-display text-xl font-bold">Related services</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {a.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="inline-flex rounded-full border border-hairline px-4 py-2 text-sm font-semibold transition hover:border-brand hover:text-brand">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      <section aria-labelledby="related-title" className="section bg-band">
        <div className="container-x">
          <h2 id="related-title" className="h2">
            Keep <span className="accent">reading</span>
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ArticleCard article={r} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand before="Ready to put this into" accent="practice?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              mainEntityOfPage: url,
              url,
              headline: a.title,
              description: a.description,
              abstract: a.summary,
              datePublished: a.published,
              dateModified: a.published,
              wordCount: [a.summary, ...a.body.flatMap((b) => (b.type === "ul" ? b.items : [b.text]))].join(" ").split(/\s+/).length,
              articleSection: a.category,
              author: { "@id": organizationId },
              publisher: { "@id": organizationId },
              image: `${site.url}/opengraph-image`,
            },
            {
              "@type": "FAQPage",
              mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
    </>
  );
}

import { visuals } from "@/content/visuals";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { articles, blogIndex } from "@/content/blog";
import { JsonLd } from "@/components/JsonLd";
import { organizationId } from "@/lib/schema";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ArticleCard } from "@/components/inner/ArticleCard";
import { CtaBand } from "@/components/inner/CtaBand";

export const metadata: Metadata = {
  title: blogIndex.metaTitle,
  description: blogIndex.metaDescription,
  alternates: { canonical: "/blog" },
  openGraph: { title: `${blogIndex.metaTitle} | ${site.name}`, description: blogIndex.metaDescription, url: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <section aria-labelledby="blog-title" className="relative isolate overflow-hidden pt-32 pb-14 sm:pt-40 md:pb-20">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Blogs", href: "/blog" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <h1 id="blog-title" className="font-display text-[clamp(3.25rem,16vw,6rem)] leading-[0.92] font-bold tracking-tight sm:text-[7rem] lg:text-[8rem]">
              {blogIndex.h1.before} <span className="accent">{blogIndex.h1.accent}</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-dim lg:pb-6">{blogIndex.lead}</p>
          </div>
        </div>
      </section>

      <section aria-label="Latest articles" className="pb-13 md:pb-16">
        <div className="container-x">
          <ArticleCard article={{ ...featured, photo: visuals["blog-featured-article"], photoAlt: "Reading a business guide" }} featured />
          <ul className="mt-20 grid gap-x-8 gap-y-16 border-t border-hairline pt-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand before="Rather talk it through with" accent="an expert?" link="Let's talk" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blog#blog`,
          url: `${site.url}/blog`,
          name: `${site.name} Blog`,
          description: blogIndex.metaDescription,
          publisher: { "@id": organizationId },
          blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${site.url}/blog/${a.slug}`, datePublished: a.published })),
        }}
      />
    </>
  );
}

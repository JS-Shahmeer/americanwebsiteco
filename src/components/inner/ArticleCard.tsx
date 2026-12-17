import Link from "next/link";
import { Photo } from "@/components/Photo";
import type { Article } from "@/content/blog";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });

/** Blog card used on the blog index and as related reading under articles. */
export function ArticleCard({ article, featured = false, headingLevel = "h2" }: { article: Article; featured?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className={`group relative ${featured ? "grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14" : ""}`}>
      <div className={`relative overflow-hidden rounded-[2rem] border border-hairline bg-card ${featured ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Photo id={article.photo} alt={article.photoAlt} sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="transition duration-700 group-hover:scale-105" />
        <span className="absolute top-5 left-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{article.category}</span>
      </div>
      <div className={featured ? "" : "mt-6"}>
        <p className="text-sm text-dim">
          <time dateTime={article.published}>{formatDate(article.published)}</time> · {article.readMinutes} min read
        </p>
        <H className={`mt-3 font-display leading-snug font-bold ${featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-xl sm:text-2xl"}`}>
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 hover:text-brand">
            {article.title}
          </Link>
        </H>
        <p className={`mt-4 leading-relaxed text-dim ${featured ? "text-lg" : ""}`}>{article.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Read article
          <svg viewBox="0 0 24 24" className="size-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </article>
  );
}

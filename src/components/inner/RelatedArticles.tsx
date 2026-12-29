import { articles } from "@/content/blog";
import { ArticleCard } from "./ArticleCard";

/** "Related reading" band on service pages: articles that link to this service. Renders nothing when there are none. */
export function RelatedArticles({ href, className = "bg-black" }: { href: string; className?: string }) {
  const related = articles.filter((a) => a.services.some((s) => s.href === href)).slice(0, 3);
  if (!related.length) return null;
  return (
    <section aria-labelledby="related-title" className={`section ${className}`}>
      <div className="container-x">
        <h2 id="related-title" className="h2">
          Related <span className="accent">reading</span>
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {related.map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Photo } from "@/components/Photo";
import { Breadcrumbs, type Crumb } from "@/components/inner/Breadcrumbs";

/** Centred photo banner (same look as the Template 3 hero) with breadcrumbs, title and lead. No buttons. */
export function PageBanner({
  id,
  crumbs,
  before,
  accent,
  lead,
  photo,
}: {
  id: string;
  crumbs: Crumb[];
  before: string;
  accent: string;
  lead: React.ReactNode;
  photo: string;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate flex min-h-[78svh] items-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 -z-10">
        <Photo id={photo} alt="" sizes="100vw" priority />
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>
      <div className="container-x flex flex-col items-center text-center">
        <Breadcrumbs items={crumbs} />
        <h1 id={id} className="mt-8 font-display text-[clamp(2.25rem,11vw,3.75rem)] leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
          {before} <span className="accent">{accent}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-dim">{lead}</p>
      </div>
    </section>
  );
}

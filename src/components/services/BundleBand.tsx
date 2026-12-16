import Link from "next/link";
import { bundle } from "@/content/services";
import { ProposalButton } from "@/components/ProposalButton";
import { Icon } from "./Icon";
import { ArrowUpRight } from "./shared";

/** Website + SEO + Social Media bundle pitch, shown on every service page and the Services overview. */
export function BundleBand({ id = "bundle" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate scroll-mt-24 overflow-hidden bg-brand py-20 text-on-brand md:py-24">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="animate-spin-slow absolute -top-24 -right-24 -z-10 size-[30rem] opacity-10">
        <path fill="currentColor" d="M10.5 0h3v8.4l6-6 2.1 2.1-6 6H24v3h-8.4l6 6-2.1 2.1-6-6V24h-3v-8.4l-6 6-2.1-2.1 6-6H0v-3h8.4l-6-6 2.1-2.1 6 6z" />
      </svg>
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.02] font-bold sm:text-5xl lg:text-6xl">
            {bundle.title.before} <span className="font-serif font-normal italic">{bundle.title.accent}</span>
          </h2>
          <p className="text-lg leading-relaxed opacity-80">{bundle.lead}</p>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {bundle.parts.map((p, i) => (
            <li key={p.title} className="relative rounded-3xl bg-on-brand p-7 text-brand">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-on-brand">
                  <Icon name={p.icon} className="size-6" />
                </span>
                <span aria-hidden="true" className="font-display text-4xl font-bold opacity-25">
                  {i < bundle.parts.length - 1 ? "+" : "="}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 leading-relaxed opacity-75">{p.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ProposalButton className="btn bg-on-brand px-7 py-3.5 text-brand hover:-translate-y-0.5">
            Get a bundle proposal <ArrowUpRight className="size-4" />
          </ProposalButton>
          <Link href="/website-calculator" className="font-semibold underline decoration-2 underline-offset-8">
            Estimate my website cost
          </Link>
        </div>
      </div>
    </section>
  );
}

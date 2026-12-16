import Link from "next/link";
import { nav, services, site } from "@/content/site";
import { Logo } from "./Logo";

const industries = nav.find((n) => n.label === "Industries")?.children ?? [];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-band pb-24 text-paper">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-dim">{site.tagline}</p>
          <address className="space-y-2 text-sm not-italic">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-brand">
              <Dot /> Call: {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand">
              <Dot /> {site.email}
            </a>
            <span className="flex items-center gap-2 text-dim">
              <Dot /> {site.hours}
            </span>
          </address>
        </div>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>
          ))}
          <FooterLink href="/website-calculator">Website Calculator</FooterLink>
        </FooterCol>

        <FooterCol title="Company">
          <FooterLink href="/about">About Us</FooterLink>
          <FooterLink href="/case-studies">Case Studies</FooterLink>
          <FooterLink href="/blog">Blogs</FooterLink>
          <FooterLink href="/reviews">Reviews</FooterLink>
          <FooterLink href="/contact">Contact Us</FooterLink>
          <FooterLink href="/industries">Industries We Serve</FooterLink>
        </FooterCol>

        <FooterCol title="Top Industries">
          {industries.map((i) => (
            <FooterLink key={i.href} href={i.href}>{i.label}</FooterLink>
          ))}
        </FooterCol>
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-4 border-t border-hairline py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© <Year /> {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-paper">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-paper">Terms & Conditions</Link></li>
            <li><Link href="/refund-policy" className="hover:text-paper">Refund Policy</Link></li>
            <li><a href="/sitemap.xml" className="hover:text-paper">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Dot() {
  return <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />;
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-mono text-[11px] tracking-[0.2em] text-dim uppercase">{title}</h2>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-paper/85 transition hover:text-brand">{children}</Link>
    </li>
  );
}

/** Cached at build/revalidation time so the page stays fully static. */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

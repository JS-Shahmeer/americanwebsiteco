import Link from "next/link";
import { nav, services, site } from "@/content/site";
import { Logo } from "./Logo";

const industries = nav.find((n) => n.label === "Industries")?.children ?? [];

export function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-sm text-sm leading-relaxed">{site.description}</p>
          <address className="space-y-1 text-sm not-italic">
            <a href={site.phoneHref} className="block hover:text-white">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block hover:text-white">{site.email}</a>
            <span className="block">{site.hours}</span>
          </address>
        </div>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Industries">
          {industries.map((i) => (
            <FooterLink key={i.href} href={i.href}>{i.label}</FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Company">
          <FooterLink href="/about">About us</FooterLink>
          <FooterLink href="/case-studies">Case studies</FooterLink>
          <FooterLink href="/plans">Plans & pricing</FooterLink>
          <FooterLink href="/reviews">Reviews</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterCol>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© <Year /> {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms & conditions</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">{title}</h2>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition hover:text-white">{children}</Link>
    </li>
  );
}

/** Cached at build/revalidation time so the page stays fully static. */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

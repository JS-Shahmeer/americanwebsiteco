import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { ProposalModal } from "@/components/ProposalModal";
import { formOptionBySlug, serviceMenu } from "@/content/services";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";
import { paletteSwitcher, palettePrePaintScript } from "@/content/palettes";
import { JsonLd } from "@/components/JsonLd";
import { siteSchema } from "@/lib/schema";
import { SiteAnalytics } from "@/components/SiteAnalytics";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: "italic", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Website, SEO, Social Media & AI Agency in the USA`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
  keywords: [
    "web design agency",
    "website design USA",
    "small business website",
    "SEO agency",
    "GEO generative engine optimization",
    "AEO answer engine optimization",
    "Next.js development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: `${site.name} | Website, SEO, Social Media & AI Agency`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Website, SEO, Social Media & AI Agency`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-US"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${grotesk.variable} ${serif.variable}`}
      suppressHydrationWarning={paletteSwitcher}
    >
      {paletteSwitcher && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: palettePrePaintScript }} />
        </head>
      )}
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded bg-paper px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header menu={serviceMenu} />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <ProposalModal serviceBySlug={formOptionBySlug} />
        {paletteSwitcher && <PaletteSwitcher />}
        <JsonLd data={siteSchema()} />
        <SiteAnalytics />
      </body>
    </html>
  );
}

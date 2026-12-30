import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** Brand logo (public/logo.png, white and lime on transparent, for dark backgrounds). */
export function Logo({ priority = false, className = "h-8 sm:h-9" }: { priority?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center">
      <Image src="/logo.png" alt={site.name} width={1200} height={220} sizes="200px" priority={priority} className={`w-auto ${className}`} />
    </Link>
  );
}

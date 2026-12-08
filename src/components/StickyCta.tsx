import Link from "next/link";

/** Floating "Request Proposal" pill, pinned to the bottom of the viewport. */
export function StickyCta() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center">
      <Link href="#contact" className="btn-primary pointer-events-auto px-7! text-xs! tracking-[0.15em] uppercase">
        Request Proposal
      </Link>
    </div>
  );
}

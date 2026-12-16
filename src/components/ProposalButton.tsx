"use client";

import { openProposal } from "@/lib/proposal";

/** Button that opens the "Request a free proposal" popup. */
export function ProposalButton({ children, className = "btn-primary" }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openProposal} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}

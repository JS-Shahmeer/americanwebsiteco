/** Opens the "Request a free proposal" popup (ProposalModal listens for this event). */
export const PROPOSAL_EVENT = "awc:proposal";

export function openProposal() {
  window.dispatchEvent(new Event(PROPOSAL_EVENT));
}

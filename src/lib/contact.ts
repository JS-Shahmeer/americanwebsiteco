import type { MouseEvent } from "react";

/**
 * onClick for "/#contact" links: scroll to this page's own enquiry form when
 * it has one, otherwise let the link take the visitor to the homepage form.
 */
export function toContact(e: MouseEvent<HTMLAnchorElement>) {
  const form = document.getElementById("contact");
  if (!form) return;
  e.preventDefault();
  form.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", "#contact");
}

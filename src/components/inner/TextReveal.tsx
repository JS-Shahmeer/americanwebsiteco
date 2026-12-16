/** Large statement whose words fill in from grey to full colour as it scrolls into view (deswave style). */
export function TextReveal({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={className}>
      <span className="text-reveal">{children}</span>
    </p>
  );
}

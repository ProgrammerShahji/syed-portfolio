export function ArrowIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 15 18 6" /><path d="M10 6h8v8" /><circle cx="6" cy="18" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default function ArrowBox({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span className={`arrow-swap grid shrink-0 place-items-center rounded-[.65rem] bg-[#2b343a] text-accent ${size === "sm" ? "size-8" : "size-10"}`}>
      <ArrowIcon size={size === "sm" ? 16 : 18} /><ArrowIcon size={size === "sm" ? 16 : 18} />
    </span>
  );
}

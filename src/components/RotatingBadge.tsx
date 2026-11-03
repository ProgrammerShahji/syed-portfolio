export default function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  return (<svg viewBox="0 0 200 200" className={`spin ${className}`} aria-hidden="true"><defs><path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs><text fontSize="15" fontWeight="800" letterSpacing="4" fill="currentColor"><textPath href="#badge-circle">{text}</textPath></text></svg>);
}

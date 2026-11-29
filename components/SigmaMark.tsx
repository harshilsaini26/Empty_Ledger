// The League of Ledger mark: a Σ, because analysis is mostly adding things up.
// Hover the logo and digits fly into the sigma while its stroke redraws itself,
// as if it were summing them. At rest it rocks gently now and then.
export function SigmaMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`sigma-mark ${className}`} style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 32 32" width={size} height={size} className="sigma-svg">
        <rect x="1" y="1" width="30" height="30" rx="8" className="sigma-tile" />
        <path d="M22.5 8.5H10.5L17 16L10.5 23.5H22.5" pathLength={1} className="sigma-stroke" />
      </svg>
      <span className="sigma-digits">
        <span style={{ ["--k" as string]: 0 }}>1</span>
        <span style={{ ["--k" as string]: 1 }}>2</span>
        <span style={{ ["--k" as string]: 2 }}>3</span>
      </span>
    </span>
  );
}

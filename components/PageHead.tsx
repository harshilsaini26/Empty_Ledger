/** Page title block: a small label that says what the page is, a large serif title, one-line lede, then an ink rule that draws across. */
export function PageHead({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="mb-10">
      <div className="eyebrow hero-in" style={{ ["--w" as string]: 0 }}>
        {eyebrow}
      </div>
      <h1 className="hero-in mt-4 text-5xl leading-[0.98] sm:text-6xl md:text-7xl" style={{ ["--w" as string]: 1 }}>
        {title}
      </h1>
      {children && (
        <p className="hero-in mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-muted" style={{ ["--w" as string]: 2 }}>
          {children}
        </p>
      )}
      <div aria-hidden className="rule-draw mt-8 h-[2px] bg-frame" />
    </header>
  );
}

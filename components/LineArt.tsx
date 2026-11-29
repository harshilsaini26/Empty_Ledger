// Isometric line drawings for the home page. Every stroke has pathLength=1 so
// CSS can draw it in when its section scrolls into view (.draw in globals.css).
// Faces are filled with paper so nearer shapes hide farther ones, and one face
// per drawing takes the league colour.

type V = [number, number, number];
const S = 1;
const CX = 100;
const CY = 70;
const pt = ([x, y, z]: V, cx = CX, cy = CY): [number, number] => [cx + (x - y) * 0.866 * S, cy + (x + y) * 0.5 * S - z * S];
const poly = (vs: V[], cx?: number, cy?: number) => "M" + vs.map((v) => pt(v, cx, cy).map((n) => n.toFixed(1)).join(" ")).join(" L") + " Z";
const seg = (a: V, b: V, cx?: number, cy?: number) => `M${pt(a, cx, cy).map((n) => n.toFixed(1)).join(" ")} L${pt(b, cx, cy).map((n) => n.toFixed(1)).join(" ")}`;

type Face = "top" | "right" | "left";
const PAPER = "var(--bg)";
const LEAGUE = "color-mix(in srgb, var(--league) 45%, var(--bg))";

/** A box at (x, y, z) with size (w, d, h). `tint` picks the face that takes the league colour. */
function Box({ at, size, tint, i = 0 }: { at: V; size: V; tint?: Face; i?: number }) {
  const [x, y, z] = at;
  const [w, d, h] = size;
  const top: V[] = [
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ];
  const right: V[] = [
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h],
  ];
  const left: V[] = [
    [x, y + d, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ];
  const f = (face: Face) => (tint === face ? LEAGUE : PAPER);
  return (
    <g style={{ ["--s" as string]: i }}>
      <path pathLength={1} d={poly(left)} fill={f("left")} />
      <path pathLength={1} d={poly(right)} fill={f("right")} />
      <path pathLength={1} d={poly(top)} fill={f("top")} />
    </g>
  );
}

function Line({ a, b, i = 0 }: { a: V; b: V; i?: number }) {
  return <path pathLength={1} d={seg(a, b)} style={{ ["--s" as string]: i }} />;
}

function Svg({ children, label, vb }: { children: React.ReactNode; label: string; vb: string }) {
  return (
    <svg viewBox={vb} className="draw mx-auto block h-[150px] w-auto max-w-full sm:h-[170px]" role="img" aria-label={label} fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  );
}

/** Learn: an open ledger on a reading stand, with a coin bookmark. */
export function ArtBook() {
  // Two pages, each a gently curved sheet.
  const page = (side: 1 | -1, i: number) => {
    const a = pt([0, 0, 22]);
    const b = pt(side === 1 ? [58, 0, 22] : [0, 58, 22]);
    const c = pt(side === 1 ? [58, 40, 14] : [40, 58, 14]);
    const d = pt([0, 40, 6]);
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2 - 8;
    return (
      <path
        pathLength={1}
        style={{ ["--s" as string]: i }}
        fill={side === 1 ? PAPER : LEAGUE}
        d={`M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]} L${c[0]} ${c[1]} Q${(c[0] + d[0]) / 2} ${(c[1] + d[1]) / 2 - 8} ${d[0]} ${d[1]} Z`}
      />
    );
  };
  const rules = [10, 18, 26, 34].map((k, i) => {
    const a = pt([8, 6 + k * 0.85, 21 - k * 0.2]);
    const b = pt([50, 6 + k * 0.85, 21 - k * 0.2]);
    return <path key={k} pathLength={1} style={{ ["--s" as string]: 4 + i }} d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 5} ${b[0]} ${b[1]}`} />;
  });
  const coin = pt([64, 46, 4]);
  return (
    <Svg label="An open ledger on a stand" vb="33 42 135 117">
      <Box at={[-6, -6, -18]} size={[72, 70, 6]} i={0} />
      <Line a={[10, 30, -12]} b={[16, 30, 6]} i={1} />
      <Line a={[40, 30, -12]} b={[34, 30, 8]} i={1} />
      {page(-1, 2)}
      {page(1, 3)}
      {rules}
      <ellipse pathLength={1} cx={coin[0]} cy={coin[1]} rx="11" ry="6" fill={LEAGUE} style={{ ["--s" as string]: 8 }} />
      <ellipse pathLength={1} cx={coin[0]} cy={coin[1] - 3} rx="11" ry="6" fill={PAPER} style={{ ["--s" as string]: 8 }} />
      <path pathLength={1} d={`M${coin[0] - 3} ${coin[1] - 3} h6`} style={{ ["--s" as string]: 9 }} />
    </Svg>
  );
}

/** Play: an arcade joystick box with two buttons. */
export function ArtArcade() {
  const top = pt([30, 22, 24]);
  const knob = pt([30, 22, 50]);
  const b1 = pt([62, 18, 24]);
  const b2 = pt([62, 34, 24]);
  return (
    <Svg label="An arcade joystick" vb="47 31 134 115">
      <Box at={[0, 0, 0]} size={[86, 54, 24]} tint="right" i={0} />
      <path pathLength={1} d={`M${top[0]} ${top[1]} L${knob[0]} ${knob[1] + 6}`} style={{ ["--s" as string]: 3 }} strokeWidth={3} />
      <ellipse pathLength={1} cx={top[0]} cy={top[1]} rx="10" ry="5" fill={PAPER} style={{ ["--s" as string]: 2 }} />
      <circle pathLength={1} cx={knob[0]} cy={knob[1]} r="9" fill={LEAGUE} style={{ ["--s" as string]: 4 }} />
      <path pathLength={1} d={`M${knob[0] - 4} ${knob[1] - 4} q3 -3 7 -1`} style={{ ["--s" as string]: 5 }} />
      {[b1, b2].map((b, i) => (
        <g key={i} style={{ ["--s" as string]: 5 + i }}>
          <ellipse pathLength={1} cx={b[0]} cy={b[1] + 2} rx="8" ry="4" fill={PAPER} />
          <ellipse pathLength={1} cx={b[0]} cy={b[1] - 1} rx="8" ry="4" fill={i ? LEAGUE : PAPER} />
        </g>
      ))}
    </Svg>
  );
}

/** Explore: three buildings of different heights, like a sector of companies. */
export function ArtBuildings() {
  const windows = (x: number, y: number, h: number, w: number, i: number) => {
    const out: React.ReactNode[] = [];
    for (let z = 8; z < h - 6; z += 12) {
      for (let k = 5; k < w - 4; k += 9) {
        out.push(<Line key={`${x}-${z}-${k}`} a={[x + w, y + k, z]} b={[x + w, y + k, z + 6]} i={i} />);
      }
    }
    return out;
  };
  return (
    <Svg label="Three office buildings" vb="33 -34 116 170">
      <Box at={[-30, 10, 0]} size={[30, 30, 70]} i={0} />
      <Box at={[6, -6, 0]} size={[30, 30, 98]} tint="right" i={1} />
      <Box at={[40, 20, 0]} size={[30, 30, 46]} i={2} />
      {windows(6, -6, 98, 30, 5)}
      {windows(40, 20, 46, 30, 6)}
    </Svg>
  );
}

/** Analyze: a spreadsheet with a magnifying glass over one column. */
export function ArtSheet() {
  const corner = (x: number, y: number) => pt([x, y, 0]);
  const rows: React.ReactNode[] = [];
  for (let k = 12; k < 80; k += 12) rows.push(<Line key={`r${k}`} a={[0, k, 0]} b={[90, k, 0]} i={2} />);
  for (let k = 30; k < 90; k += 30) rows.push(<Line key={`c${k}`} a={[k, 0, 0]} b={[k, 80, 0]} i={3} />);
  const lens = corner(60, 40);
  return (
    <Svg label="A spreadsheet under a magnifying glass" vb="24 60 160 101">
      <path pathLength={1} d={poly([[0, 0, 0], [90, 0, 0], [90, 80, 0], [0, 80, 0]])} fill={PAPER} style={{ ["--s" as string]: 0 }} />
      <path pathLength={1} d={poly([[0, 0, 0], [90, 0, 0], [90, 12, 0], [0, 12, 0]])} fill={LEAGUE} style={{ ["--s" as string]: 1 }} />
      {rows}
      <g style={{ ["--s" as string]: 6 }}>
        <path pathLength={1} d={`M${lens[0] + 14} ${lens[1] - 20} l22 16`} strokeWidth={5} />
        <circle pathLength={1} cx={lens[0]} cy={lens[1] - 34} r="20" fill="color-mix(in srgb, var(--bg) 70%, transparent)" strokeWidth={2.2} />
        <path pathLength={1} d={`M${lens[0] - 10} ${lens[1] - 30} l6 -6 l5 4 l9 -10`} stroke="var(--accent)" strokeWidth={2} />
      </g>
    </Svg>
  );
}

/** Research: a journal standing open with a formula and a rising curve. */
export function ArtJournal() {
  return (
    <Svg label="A research journal with a chart" vb="87 -32 110 158">
      <Box at={[0, 0, 0]} size={[70, 8, 96]} tint="left" i={0} />
      <path pathLength={1} d={seg([8, 8, 82], [52, 8, 82])} style={{ ["--s" as string]: 2 }} />
      <path pathLength={1} d={seg([8, 8, 74], [40, 8, 74])} style={{ ["--s" as string]: 3 }} />
      {(() => {
        const a = pt([8, 8, 20]);
        const b = pt([30, 8, 34]);
        const c = pt([46, 8, 30]);
        const d = pt([62, 8, 60]);
        return <path pathLength={1} d={`M${a[0]} ${a[1]} C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`} strokeWidth={2} stroke="var(--accent)" style={{ ["--s" as string]: 5 }} />;
      })()}
      <path pathLength={1} d={seg([8, 8, 14], [62, 8, 14])} style={{ ["--s" as string]: 4 }} />
      <path pathLength={1} d={seg([8, 8, 14], [8, 8, 64])} style={{ ["--s" as string]: 4 }} />
      <Box at={[78, -10, 0]} size={[16, 16, 6]} i={6} />
      <Box at={[78, -10, 6]} size={[16, 16, 6]} tint="top" i={7} />
    </Svg>
  );
}

/** Bogleheads: a three-fund pie on a stack of coins. */
export function ArtPie() {
  const c = pt([40, 40, 18]);
  const rx = 64;
  const ry = 36;
  const at = (a: number) => [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)];
  const wedge = (a0: number, a1: number) => {
    const [x0, y0] = at(a0);
    const [x1, y1] = at(a1);
    return `M${c[0]} ${c[1]} L${x0.toFixed(1)} ${y0.toFixed(1)} A${rx} ${ry} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
  };
  return (
    <Svg label="A three-fund pie chart" vb="30 50 140 96">
      <ellipse pathLength={1} cx={c[0]} cy={c[1] + 10} rx={rx} ry={ry} fill={PAPER} style={{ ["--s" as string]: 0 }} />
      <path pathLength={1} d={`M${c[0] - rx} ${c[1]} v10 M${c[0] + rx} ${c[1]} v10`} style={{ ["--s" as string]: 1 }} />
      <path pathLength={1} d={wedge(-Math.PI / 2, Math.PI * 0.7)} fill={PAPER} style={{ ["--s" as string]: 2 }} />
      <path pathLength={1} d={wedge(Math.PI * 0.7, Math.PI * 1.15)} fill={LEAGUE} style={{ ["--s" as string]: 3 }} />
      <path pathLength={1} d={wedge(Math.PI * 1.15, Math.PI * 1.5)} fill="var(--hi-soft)" style={{ ["--s" as string]: 4 }} />
    </Svg>
  );
}

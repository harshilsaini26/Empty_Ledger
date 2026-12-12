# League of Ledger design language

**Thesis:** an editorial ledger you can play with. Warm paper, ink rules that frame every section, a light serif for the big ideas and a league colour each reader picks for themselves. The page should feel printed and calm until you touch it, and then everything answers back.

The layout spirit (full-bleed sections divided by ink rules, a pinned question on the left with content on the right, line drawings, flip cards with coloured hard shadows) was inspired by peabodyhouse.com. Every component, drawing, colour and line of copy here is our own.

## Tokens (`app/globals.css`)

| Role | Light | Dark | Notes |
|---|---|---|---|
| Paper (`--bg`) | `#f6f1e8` | `#16130f` | warm ledger paper |
| Panel (`--panel`) | `#fffcf6` | `#1e1a15` | cards, inputs |
| Ink (`--ink`, `--frame`) | `#221e1a` | `#f2ece2` | 14.7:1 on paper; `--frame` draws the 2px structural rules |
| Muted (`--muted`) | `#625a50` | `#ada496` | 6.0:1 on paper |
| League (`--league`) | per league | per league | bright swatch for coins, hard shadows, highlights. Decoration only |
| Accent (`--accent`) | per league | per league | text and fills. Every league passes 4.5:1 on paper and with its `--on-accent` |
| Highlighter (`--hi`) | `#f2c14e` | `#f2c14e` | XP, streaks, "best" (always with dark ink text) |
| Red pen (`--bad`) | `#b23b35` | `#f08a7e` | wrong answers, red flags |
| Good (`--good`) | `#2b6a49` | `#6fcf9f` | right answers. Fixed, whatever the league |

### Leagues

The reader picks a league with the symbol coins on the home page or in the footer. It is stored in `localStorage` (`lol-league`) and applied as `<html data-league>` by an inline script before first paint (`lib/league.ts`).

| League | Coin | Swatch | Accent (light) |
|---|---|---|---|
| The Bulls | ▲ | `#e0a23a` | `#8f5a10` |
| The Bears | ▼ | `#d8645a` | `#b23b35` |
| The Analyst (default) | Σ | `#4e9a72` | `#2e6b4e` |
| The Fixer | % | `#5b85d0` | `#3b62ae` |

A saved league that no longer exists falls back to The Analyst.

### The mark

The logo is a Σ on a tile in the league colour (`components/SigmaMark.tsx`, favicon `app/icon.svg`): analysis is mostly adding things up. Hover it and three digits fly into the sigma while its stroke redraws, as if it were summing them. At rest it rocks now and then.

### Type

- Headlines (`h1`, `h2`, `.font-display`): Instrument Serif, a single light weight. `font-synthesis: none` keeps old `font-extrabold` classes from faking a bold.
- Body and controls: Inter, chosen for legibility. The root size steps up to 17px from 768px and 18px from 1536px, so every rem-based size scales with it.
- Numbers, tickers and stamps: JetBrains Mono.
- Section labels (`.eyebrow`): small bold sans, sentence case.

### Shape

- Sections are full-bleed and divided by 2px ink rules (`rule-t`, `rule-b`, `rule-l`, `rule-r` utilities).
- Cards have a 1.5px ink border and 6px corners, and no blurred shadows.
- Hard offset shadows carry the colour: buttons press down into an ink shadow; clickable cards lift up and left onto a league-coloured one.

## Motion

Built with the motion-design skill. The personality is **Playful**, held back by an editorial layout: everything moves on one curve, and only one thing at a time asks for attention.

- **Signature easing:** `--ease-pop` (`cubic-bezier(0.34, 1.56, 0.64, 1)`, about 10% overshoot) for entrances and feedback; `--ease-out` for fades; `--ease-drift` for strokes and rules.
- **Durations:** 140 / 260 / 520 ms, plus 700–1100 ms for theatrical reveals (headline words, line drawings).
- **Entrance:** blocks rise 26px on the pop curve as they scroll in (`data-reveal`, stagger `--d` × 70ms, capped at six steps). Headline words rise out of a clip line 60ms apart. Every route change fades the page up 14px.

### Three layers

| Layer | What moves |
|---|---|
| **Primary** | Scroll reveals, the hero headline, flip cards in "Who's at the desk?", button presses, dragging line items onto the balance scale |
| **Secondary** | Line drawings stroke themselves in; link rules turn into a flowing wave and their dot hops (`SquiggleLink`); company rows fill from the left; hard shadows slide out under cards; buttons are slightly magnetic |
| **Ambient** | The live market desk; coins that tilt toward the pointer and glint; the rocking Σ; the formula ticker; footer letters that lift near the pointer |

### Signature moments

- **The market desk** (`components/MarketDesk.tsx`). A hand-printed candlestick chart that prints a new candle every 0.8s, with an 8-period moving average in the league colour. The pointer steers it: above the middle the bulls take over, below it the bears, and a crosshair reads out the candle underneath. A click rings the bell, jolting the price and floating a % tag. Formula chips drift over the chart, dodge the pointer and spring back.
- **Pick your league** (`components/LeagueCoins.tsx`). Four coins stamped ▲, ▼, Σ and %, one for each league: the Bulls, the Bears, the Analyst and the Fixer. They tilt in 3D toward the pointer, a glint sweeps across them, they spin when hovered, and the one you pick flips, hops and throws out a burst of symbols. The whole site re-colours.
- **Make the books balance** (`components/BalanceScale.tsx`). Drag a line item and it lifts off with a league-coloured shadow; the pans turn dashed while you drag and the one under the pointer swells to catch it. The chip squashes as it lands. Tap or Enter still moves an item one step, for keyboards and screen readers.
- **The stamp** (carried over). Slams in from 2.2× with a tilt on every answer.

### Reduced motion

Under `prefers-reduced-motion`, every animation and transition collapses to its end state, reveals show at once, drawings are fully drawn, the market desk draws a single still frame, and the ticker, glints and confetti stop. State still reads through colour, borders and text.

## Platform conventions

- **Mobile navigation:** a bottom tab bar (Home, Learn, Play, Explore, Analyze) below 1024px, with 56px targets and safe-area padding. Research and Bogleheads live under Learn there.
- **Keyboard:** answers take 1–4 or A–D, Higher or Lower takes ↑ / ↓ / →, the report tabs take arrow keys, flip cards open with Enter and close with their × button, and a skip link leads to the content.
- **Focus:** visible `:focus-visible` rings in blue pencil.
- **Light and dark:** both follow the system setting.

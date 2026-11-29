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

The reader picks a league with the eye coins on the home page or in the footer. It is stored in `localStorage` (`lol-league`) and applied as `<html data-league>` by an inline script before first paint (`lib/league.ts`).

| League | Swatch | Accent (light) |
|---|---|---|
| The Auditors (default) | `#4e9a72` | `#2e6b4e` |
| The Bulls | `#e0a23a` | `#8f5a10` |
| The Cash Cows | `#4db3a3` | `#1c7368` |
| The Blue Chips | `#5b85d0` | `#3b62ae` |
| The Dividend Club | `#a06bc0` | `#7a4796` |
| The Red Pens | `#d8645a` | `#b23b35` |

### Type

- Headlines (`h1`, `h2`, `.font-display`): Instrument Serif, a single light weight. `font-synthesis: none` keeps old `font-extrabold` classes from faking a bold.
- Body and controls: Instrument Sans.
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
| **Primary** | Scroll reveals, the hero headline, flip cards in "Who's at the desk?", button presses, the balance scale |
| **Secondary** | Line drawings stroke themselves in; link rules turn into a flowing wave and their dot hops (`SquiggleLink`); company rows fill from the left; hard shadows slide out under cards; buttons are slightly magnetic |
| **Ambient** | The ledger field; coins that blink and watch the pointer; the logo's blinking eye; the formula ticker; footer letters that lift near the pointer |

### Signature moments

- **The ledger field** (`components/LedgerField.tsx`). About seventy ruled lines that crowd together along a drifting price line, so a chart appears out of the paper without being drawn. The pointer is a reading lens that bends the lines and tints them in the league colour; a click sends a ripple across the page.
- **Pick your league** (`components/LeagueCoins.tsx`). Six coins with eyes. They follow the pointer, blink on staggered timers, and all turn to look at the coin you pick while it squashes and hops. The whole site re-colours.
- **The stamp** (carried over). Slams in from 2.2× with a tilt on every answer.

### Reduced motion

Under `prefers-reduced-motion`, every animation and transition collapses to its end state, reveals show at once, drawings are fully drawn, the ledger field draws a single still frame, and the ticker, blinking and confetti stop. State still reads through colour, borders and text.

## Platform conventions

- **Mobile navigation:** a bottom tab bar (Home, Learn, Play, Explore, Analyze) below 1024px, with 56px targets and safe-area padding. Research and Bogleheads live under Learn there.
- **Keyboard:** answers take 1–4 or A–D, Higher or Lower takes ↑ / ↓ / →, the report tabs take arrow keys, flip cards open with Enter and close with their × button, and a skip link leads to the content.
- **Focus:** visible `:focus-visible` rings in blue pencil.
- **Light and dark:** both follow the system setting.

# Design system

Carried over from the printed memo so the page and the PDF read as one piece of
work. Palette is a single-hue blue ladder — **lightness carries meaning**.

---

## Colour

Single hue. Do not introduce a second one. The darkest step is always the most
important thing in a figure.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F7F2EB` | page background |
| `--ink` | `#081F5C` | headings, the most important data step |
| `--ink-80` | `rgba(8,31,92,.80)` | body text |
| `--ink-72` | `rgba(8,31,92,.72)` | small labels |
| `--data-2` | `#334EAC` | second data step |
| `--data-3` | `#7096D1` | third data step |
| `--data-4` | `#BAD6EB` | faintest data step |
| `--panel` | `#D0E3FF` | light panel fill |
| `--rule` | `rgba(8,31,92,.16)` | hairlines |
| `--dash` | `rgba(8,31,92,.30)` | dashed boundaries |

### Contrast rule — this bit bit us once already

Text colour depends on the panel it sits on:

| Panel | Text |
|---|---|
| `--ink` `#081F5C`, `--data-2` `#334EAC` | light: `--paper` or `--data-4` |
| `--data-3` `#7096D1` | **dark**: `--ink`. Cream on this only reaches 2.7:1 |
| `--data-4`, `--panel` | dark: `--ink` |

Every text-on-panel pair must reach **4.5:1**. Write a check into the build.

### Ink boost

Because the palette is light: stroke widths ×1.8 versus a greyscale equivalent.
Hairlines below 1.5 px disappear in pale blue. Minimum data-mark opacity 0.85.

---

## Type

| Role | Stack | Size | Line height |
|---|---|---|---|
| Display | `Inter` 800, `-0.03em` | 42 / 30 px (desktop / mobile) | 1.14 |
| Section head | `Inter` 700, `-0.02em` | 23 / 20 px | 1.32 |
| Body EN | `Inter` 400 | 17 / 16 px | 1.65 |
| Body ZH | `Noto Sans TC` 400 | 17 / 16 px | **1.9** |
| Small label | `Inter` 700, `.09em`, uppercase | 10 px | 1.5 |

Body type on the page is **larger than the PDF** (17 px vs 15 px). Screen
reading at arm's length needs it.

ZH needs the extra leading and a touch of `letter-spacing: .01em`. Do not use
the EN line-height for ZH — it looks cramped.

Measure: 62–70 characters. On mobile, full width minus 20 px gutters.

---

## Layout

- Single column. Max width **680 px** for text, figures may go to 760 px.
- Section rhythm: 72 px between sections on desktop, 48 px on mobile.
- Interactive blocks get a visible container: 1 px `--rule`, 16 px radius,
  24 px padding. They should feel like a different surface from prose.
- Sticky language toggle, top right, 44×44 px minimum touch target.

---

## Motion

| Property | Value |
|---|---|
| Standard easing | `cubic-bezier(.2,.7,.3,1)` |
| Short transition | 200 ms — hover, selection |
| Medium | 400 ms — dot movement, panel change |
| Long | 900–1200 ms — counting numbers, path drawing |
| Stagger | 40 ms between sibling elements, max 12 before it drags |

`@media (prefers-reduced-motion: reduce)` → all durations 0, final state only.

**No motion without a cause.** If nothing was tapped, dragged or scrolled into,
nothing moves.

---

## Figures

Twelve exist already as inline SVG in the memo source (`source_en.html`,
`source_zh.html`). Reuse them directly; they are already on this palette and
already pass contrast.

| # | Shows |
|---|---|
| 1 | what got cheap vs what did not |
| 2 | the author's session-1 trajectory (used in §06) |
| 3 | the model's search region vs the whole space |
| 4 | AI-first vs human-first starting points |
| 5 | individual quality up, collective diversity down |
| 6 | idea → articulation → measurement |
| 7 | three filters, one direction |
| 8 | one prompt vs five lenses |
| 9 | three evaluation dimensions move independently |
| 10 | verdict vs gap list |
| 11 | one "yes", four questions |
| 12 | allocation by evidence requirement |

Figure captions are `--ink-72`, 10 px, uppercase, above a hairline.

---

## Mobile

Assume this is the primary case, not the fallback.

- Test at 360 px width first, then scale up.
- SVG figures: `viewBox` with `preserveAspectRatio="xMidYMid meet"`, width 100%.
  Any figure wider than 4:3 needs a mobile variant with stacked rather than
  side-by-side panels — figures 1, 5, 8 and 10 all need this.
- Touch targets 44 px minimum.
- Total page weight target: **under 400 KB** before any API calls.

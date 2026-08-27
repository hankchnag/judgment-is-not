# Interaction spec

Six components. Each is a self-contained block with its own state machine.
All follow the three-beat rhythm: **judge → reveal → explain**.

Universal rules:
- One finger, one action. No drag-only interaction without a tap fallback.
- No autoplay. Motion begins on a reader action or on scroll-into-view *only*
  for the section-06 trajectory drawing.
- Every component must render something usable with JavaScript disabled or the
  API unreachable — see the fallback column.
- Respect `prefers-reduced-motion`: snap to end state, no tweening.

---

## C1 · Industry input (section 00)

| | |
|---|---|
| **Input** | One free-text field. Placeholder from `cta.industry`. |
| **Validation** | 2–60 chars. Reject empty. Do not reject anything else — a nonsense industry still demonstrates the point. |
| **Output** | Stores `industry` in component state; passed to C2. |
| **Fallback** | If the reader submits nothing, default to `apparel retail`. |

Store the submitted industry (aggregate only, no identifiers) so section 07 can
say how many industries readers have tried.

---

## C2 · Three concepts, pick the odd one (section 01)

**State machine:** `idle → generating → choosing → revealing → explained`

**generating**
- Call the model three times *in parallel*, not once for three concepts.
  Asking for three at once makes the model deliberately differentiate them,
  which destroys the effect. Independent calls are the whole point.
- Prompt (per call), EN:
  > Develop a new venture for the {industry} industry. Specify one primary
  > customer group, one product or service, the core value proposition, and how
  > the venture creates and captures value. Present the concept in approximately
  > 150 words.
- ZH prompt: same, in Traditional Chinese, ~250 字.
- Temperature: default. Do **not** raise it — a later section makes the point
  that raising it does not help.
- Show a skeleton loader, not a spinner. 3–6 s expected.

**choosing**
- Render three cards, labelled 1 / 2 / 3, no other hint.
- Question: `Which one is least like something an AI would produce?`
- Tap selects. Selection is final; no undo (the commitment matters).

**revealing**
- Persist the choice: `window.storage.set('c2:pick:'+n, ..., shared=true)`
- Show `stat.agree` from the shared aggregate.
- Then the `btn.more` button: generate ten more concepts, same prompt.
- Animate: each returning concept drops as a dot onto a 2-D field. Position is
  derived from a cheap client-side text-similarity measure between concepts
  (see `05-build-notes.md`), not from a real embedding — this is illustrative
  and must be labelled as such in the caption.
- End state: a visible cluster. The reader's pick sits inside it.

**explained** — static copy from `01-content.md` §01.

**Fallback** — ship a pre-generated set for ~12 common industries (semiconductor
supply chain, apparel retail, consumer finance, education, healthcare
equipment, food retail, logistics, insurance, SaaS, hospitality, automotive,
agriculture). If the API fails or the industry is unknown, use the closest
pre-generated set and say so plainly in a small note. These are real generated
outputs, so nothing is faked — only pre-computed.

---

## C3 · Five business units (section 02)

| | |
|---|---|
| **Control** | Slider, 0–5, integer steps. Label: "how many of the five use AI". |
| **Behaviour** | 15 dots on a field, three per unit. At 0 they are scattered. As the slider rises, that unit's three dots ease toward a shared centre. |
| **Read-out** | Two counters: `ideas: 15` (never changes) and `directions: n` (falls from ~12 to ~4). |
| **Point** | The idea count never moves. That is the whole joke. |
| **Fallback** | Static two-state image: slider at 0 and at 5. |

Ease with a 400 ms cubic-out per step. No physics simulation — it reads as
noise on a small screen.

---

## C4 · Improve with AI (section 03)

**State:** `original → iteration_1..n`

- Start from one of the C2 concepts the reader already saw, or a stock concept.
- `btn.improve` calls the model: *"Improve this venture concept. It will be
  scored on usefulness and novelty."* — this exact framing is the point; it is
  what one course team did to themselves.
- After each call, show two things side by side:
  - the new text, visibly more polished
  - a similarity counter that **climbs** each round
- Cap at 5 iterations. After iteration 3, the button label changes to
  `Improve again` with a small note: `still climbing`.
- The counter must be computed, not scripted. Use the same client-side measure
  as C2, comparing against the concept the reader started from. If the measure
  does not climb, show what actually happened — honesty here is worth more than
  a clean demo.

**Fallback** — pre-computed 5-step chain for the stock concept.

---

## C5 · Zano (section 04)

**State:** `pitch → q1_answered → q2_answered → revealed → explained`

- `q1`: two buttons — advance / pass. Record to shared storage.
- On answer, immediately show the split of all readers so far. Do **not** reveal
  anything else yet.
- `q2`: "Now: would you release production capital?" Two buttons.
- **The design intent:** most readers say advance on q1 and hesitate on q2.
  That gap is the lesson. Show both of the reader's answers together before the
  reveal, with the line: `Those were two different decisions.`
- `revealed`: the three numbers count up (12,000+ / ≈£2.3m / ≈20×), then the
  name Zano, then the outcome.
- Counting animation: 900 ms, ease-out, `prefers-reduced-motion` → instant.

**Fallback** — static text, buttons still record, aggregate hidden.

---

## C6 · Sort the four judgments (section 05)

| | |
|---|---|
| **Interaction** | Four chips, two bins: `give to AI` / `keep for people`. Drag on desktop; **tap-chip-then-tap-bin** on mobile. |
| **Items** | is it new? · is it useful? · can it make money? · should we spend a slot on it? |
| **Correct** | Only `is it new?` goes to AI. |
| **Reveal** | Show the reader's answer against the aggregate, then the correct split with the evidence each judgment requires. |
| **Tone** | Do not say "wrong". Say: *most readers keep this one for people. The course evidence says otherwise.* |

**Fallback** — a static two-column table.

---

## C7 · Trajectory drawing (section 06)

Not interactive. The only scroll-triggered motion on the page.

- SVG path draws itself over 1.2 s when the figure enters the viewport, once.
- Three labelled points appear in sequence: the model's opening concept → the
  replacement → the local refinements.
- `prefers-reduced-motion` → render complete immediately.

---

## Aggregate statistics

Use shared storage keys, batched into single objects to stay under rate limits:

```
readers:c2   → { picks: [n1,n2,n3], total }
readers:c5   → { q1: {advance,pass}, q2: {yes,notyet,no}, total }
readers:c6   → { correct, partial, none, total }
meta:industries → { count, distinct }
```

Read once on page load, write once per interaction. Never write per keystroke.
Show counts only above n=20; below that, show `be the first few` instead of a
misleading percentage.

---

## What not to build

- A scrollytelling pinned-section sequence. It breaks on mobile Safari and
  hides the interactions behind scroll position.
- A particle background.
- An AI chatbot at the bottom. The page is an argument, not an assistant.
- Confetti on "correct". The reader is supposed to feel caught out, not rewarded.

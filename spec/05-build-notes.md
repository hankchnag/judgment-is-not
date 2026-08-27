# Build notes

## Stack

Nothing here needs a framework, but one will not hurt.

| Concern | Recommendation |
|---|---|
| Rendering | Static HTML + vanilla JS is sufficient and keeps weight low. If you prefer a framework, use whatever your host prefers; there is no shared state complex enough to justify one. |
| Styling | Plain CSS with custom properties. The design system is already token-shaped. |
| Figures | Inline SVG lifted from `source_en.html` / `source_zh.html`. Do not re-draw. |
| Hosting | Any static host. The only server-side need is the model proxy below. |

---

## The language toggle

One document, two sets of strings. Toggle sets a class on `<html>`:

```css
html[lang="en"] .zh { display: none }
html[lang="zh-Hant"] .en { display: none }
```

Persist the choice in `localStorage`. Default from `navigator.language`:
anything starting `zh` → Chinese, else English.

**The toggle must also switch the prompt language used for live generation.**
A reader on the Chinese page who gets English concepts back will bounce.

Inside SVG, wrap each label in `<text class="en">` / `<text class="zh">` pairs.
Both are already present in the memo sources.

---

## Calling the model

Two options, pick one:

**A · Server proxy (recommended for a public site)**
A small serverless function holding your API key. Rate-limit by IP. Cache
aggressively — the same industry from many readers should not cost you 13 calls
each time.

**B · Pre-generated only**
No live calls at all. Ship the twelve pre-generated industry sets and let the
reader pick from a list rather than typing. Cheaper, faster, zero key
management, and honestly almost as convincing — the outputs are still real.

Start with B. Add A only if the page gets traffic worth the spend.

### Prompt hygiene

- Three concepts = **three independent calls**, never one call asking for three.
  This is the single most important implementation detail on the page.
- Do not add system instructions telling the model to be creative or diverse.
  That would rig the demonstration in the opposite direction.
- Log nothing that identifies a reader.

---

## The similarity measure

The page shows a similarity number in C2 and C4. Be honest about what it is.

**Do not claim it is an embedding similarity unless it is.** A client-side
approximation is fine and defensible:

- Normalise: lowercase, strip punctuation and stop words.
- Build character trigram sets, or a bag of terms.
- Report Jaccard or cosine over term frequencies.
- Caption it: *"a rough word-overlap measure, computed in your browser"* /
  *「在你瀏覽器裡算的粗略字詞重疊度」*

If you later run a real embedding study (see below), swap the measure and
update the caption. The interaction spec does not change.

---

## Optional: run your own benchmark

This turns the page from an explainer into a small piece of original research,
and removes any remaining dependence on course data.

Method, mirroring the class design:

1. Pick one industry you know well.
2. Write one brief. Keep it fixed.
3. Generate **20 responses each from 3 different models** = 60 baseline concepts.
   Independent calls, default temperature, no conversation history.
4. Embed all 60 (any current embedding model) and compute pairwise cosine
   similarity. Report the distribution, not just the mean.
5. Generate 3 more concepts using a deliberate structural intervention —
   e.g. forcing separate analytical lenses — and measure their distance to the 60.
6. Publish the brief, the code, the 60 texts you generated, and the numbers.

That dataset is yours. Nothing about it touches anyone else's material.

Budget: a few dollars of API credit and one or two weekends.

---

## Storage schema

Batch related values into single keys. Read once on load, write once per
interaction.

```js
// shared = true → visible to all readers
'readers:c2'      // { picks:[n,n,n], total }
'readers:c5'      // { q1:{advance,pass}, q2:{yes,notyet,no}, total }
'readers:c6'      // { correct, partial, none, total }
'meta:industries' // { count, distinct }
```

Suppress percentages below n=20. Wrap every storage call in try/catch and
degrade to hiding the statistic rather than showing a wrong one.

---

## Accessibility

- Every figure needs `role="img"`, `<title>` and `<desc>` in both languages.
- Interactive components: keyboard reachable, visible focus ring, `aria-live`
  on reveal regions so a screen reader announces the result.
- Colour is never the only cue — every data distinction also has a label.
- `prefers-reduced-motion` honoured everywhere.

---

## Definition of done

- [ ] Reads correctly at 360 px width
- [ ] Every text-on-panel pair passes 4.5:1
- [ ] Page works with JavaScript disabled (prose + static figures)
- [ ] Page works with the API unreachable (pre-generated fallbacks)
- [ ] Language toggle persists and switches generation language
- [ ] No autoplaying motion anywhere
- [ ] Footer attribution present, no course data reproduced
- [ ] Under 400 KB before API calls

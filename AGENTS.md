# Project rules

An interactive, bilingual (English / Traditional Chinese) science-communication
page about what changes when AI enters innovation work — and what does not.

The full specification lives in `spec/`. Reference material lives in
`reference/`. This file holds the standing rules.

---

## Read these before writing any code

1. `spec/00-README.md` — the goal, the three-beat rhythm, the build order
2. `spec/04-sources-and-rights.md` — the hard constraint below

Do not scaffold, do not create files, do not install anything until you have
read both and confirmed your understanding back to me.

---

## Hard constraint — check every piece of content against this

This project draws on a university course. Some of that material is the
instructor's unpublished research and other students' work. **It must never
appear in any output.**

Never generate, quote, paraphrase or reconstruct:

- The 60 benchmark business-model texts used in the course
- Any similarity score belonging to a student group, including mine
- Other groups' concepts, nominations or results
- Verbatim remarks by classmates or the instructor
- The instructor's unpublished A/B study on maternity-workwear concepts

Safe to use: published research (cite it), the public Zano case, data the
reader generates live in their own browser, and my own first-hand experience.

`spec/04-sources-and-rights.md` has the full list and the citations. If you are
unsure whether something falls inside the constraint, stop and ask me.

---

## Design principle — do not override this

**Let the reader make the mistake before you name it.**

Every section runs: reader judges → reveal that they (and most people) were
wrong → only then explain the mechanism. Most explainer pages only do the third
beat. The first two are the reason this page exists.

Consequence for motion: **every animation must be the consequence of a reader
action.** No autoplaying decoration, no particle backgrounds, no pinned
scrollytelling. Around 80% of traffic will arrive from LinkedIn on a phone.

---

## Do not redraw the figures

Twelve diagrams already exist as inline SVG inside `reference/source_en.html`
and `reference/source_zh.html`. Extract them. They already use the correct
palette, already carry bilingual labels, and already pass contrast checks.

`reference/` is read-only. Do not edit or delete anything in it.

---

## Technical constraints

- Mobile first. Test at 360 px width before anything else.
- Every text-on-panel colour pair must reach 4.5:1. Note especially: on the
  mid-blue `#7096D1`, use dark text `#081F5C` — cream only reaches 2.7:1.
- The page must still read with JavaScript disabled and with the model API
  unreachable. Ship the pre-generated fallbacks described in
  `spec/02-interactions.md`.
- Under 400 KB before any API calls.
- Honour `prefers-reduced-motion` everywhere.
- The language toggle must also switch the language used for live generation.

---

## Working style

- **Stop after each section and show me before continuing.** Do not build the
  whole site in one pass.
- Build order: sections 01, 04 and 06 first. Those three stand alone.
- Prefer plain HTML, CSS and vanilla JS. Nothing here needs a framework. If you
  think one is warranted, say why and wait for my answer.
- When the spec is ambiguous, ask rather than assume — and tell me which line
  of the spec was unclear so I can fix it.
- Keep commits small and describe what changed in one line.

---

## Attribution (goes in the page footer and the README, not in paths)

> The framing draws on *AI for Business Innovation and Venture Creation*, an MBA
> elective at IMD Business School. All data shown here is either published
> research, a public case, or generated live in your browser. No course
> materials are reproduced. The argument, and any errors, are my own.

Do not put an institution name in folder names, file names, repository names or
deployment URLs. Attribution belongs in content that people read, not in paths
that machines read.

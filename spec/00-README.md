# Project brief — "Articulation Became Free"

An interactive science-communication page about what changes when AI enters
innovation work, and what does not.

Built from a four-session MBA elective (AI for Business Innovation and Venture
Creation, IMD) plus the author's own experiments during it.

---

## The one-sentence claim

> AI made **writing a convincing proposal** nearly free. It did not make
> **deciding where to look** or **standing behind a conclusion** any cheaper.
> The recurring mistake is taking *how well something is written* as proof
> that *it is any good*.

---

## Design principle — non-negotiable

**Let the reader make the mistake before you name it.**

Every section follows a three-beat rhythm:

| Beat | What happens |
|---|---|
| 1 · Judge | Reader chooses something. No hints, no explanation yet. |
| 2 · Reveal | Reader sees they were wrong — and that most people were too. |
| 3 · Explain | Only now, the mechanism and the research. |

Most explainer pages only do beat 3. Beats 1 and 2 are what make it stick.

**Corollary for motion:** every animation must be the *consequence of a reader
action*. No autoplaying decorative motion. Rationale: ~80% of traffic will
arrive from LinkedIn on mobile — autoplay drains battery, stutters, and is
usually scrolled past unseen. Finger-triggered motion is always seen.

---

## Audience

Two, equally weighted. The page must ship bilingual with a persistent toggle.

- **European recruiters / business readers** — English, plain business register
- **Taiwanese peers** — Traditional Chinese, conversational

The language toggle sits top-right, persists across sessions, and **also
switches the language used for any live AI generation**.

---

## Non-goals

- Not a course summary. Not lecture notes.
- Not a scrollytelling film. Mobile-first, one-finger interactions.
- Not a portfolio piece about design. The argument carries it.

---

## Files in this spec

| File | Contents |
|---|---|
| `00-README.md` | This brief |
| `01-content.md` | All copy, bilingual, section by section |
| `02-interactions.md` | Behaviour spec for each interactive component |
| `03-design-system.md` | Colour, type, spacing, motion tokens |
| `04-sources-and-rights.md` | Citations, and what must NOT be published |
| `05-build-notes.md` | Stack, API, storage, deployment |

**Read `04-sources-and-rights.md` before writing any content.** It contains a
hard constraint about unpublished course data.

---

## Build order

Ship section 01, 04 and 06 first. Those three stand alone as a complete piece.
Add 02, 03 and 05 afterwards if the first version gets traction.

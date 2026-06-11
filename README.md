# The Formation Imperative — HTML Magazine Booklet

A ~50-page magazine-style condensation of the *Developing Learners, Developing
Individuals* research project (the 400+ page vault one folder up). It argues that
core competencies must be explicitly taught, grounds the case in cognitive science
and Danish *dannelse*, and ends in a 90-day implementation pathway.

**Open `index.html` in any browser.** No build step, no internet connection, no
frameworks required.

---

## Folder structure

```
booklet/
├── index.html      ← the entire booklet (all 17 sections)
├── style.css       ← magazine design system (CSS variables at the top)
├── script.js       ← optional enhancements (progress bar, nav highlight, back-to-top)
├── README.md       ← this file
├── assets/
│   ├── images/     ← put final images here (briefs are embedded in index.html)
│   ├── icons/      ← reserved for recurring action-step icons
│   └── charts/     ← reserved for data graphics (e.g. the Trivsel Gap chart)
└── exports/        ← save printed PDFs here

Source material stays in the vault (one folder up), deliberately not duplicated:
../Part-I … Part-VII/   full chapters        ../Transcripts/  28 transcripts
../sources/             research notes        ../Archive/      archived cuts
../Appendix-*/          TOK kit + protocols   ../_Condensed/   earlier compression pass
```

Keeping the booklet inside the vault root keeps the whole project portable: copy
the `Core` folder and everything — booklet, sources, transcripts, archive — moves
together.

## How to edit

- **Text:** edit `index.html` directly. Each article is a `<section class="article page" id="...">`
  with heavy comments. Section ids drive the table of contents and nav.
- **Design:** all colours, fonts, and widths are CSS variables at the top of `style.css`.
  Change `--primary` / `--accent` to retheme everything, including print.
- **Recurring boxes:** `action-box` + a variant class (`try-tomorrow`, `teacher-move`,
  `student-activity`, `discussion-prompt`, `planning-question`, `watch-for`,
  `evidence-box`, `next-step`, `student-impact`). Copy an existing box and edit.
- **Citations:** inline `(Author, Year)` inside `<span class="citation-note">`,
  resolved in the `#sources` References section. The booklet is deliberately
  self-contained: it never refers readers to the wider vault. (The complete
  bibliography with URLs lives at `../sources/Master-Bibliography.md` for
  editorial use only.) The `evidence-tag` CSS classes remain defined but unused.

## Images

All eight images are hand-built SVGs in `assets/images/` (in page order):
cover-thinking-classroom.svg · problem-two-classrooms.svg ·
stakes-shortcut-mechanism.svg · core-idea-dannelse-tree.svg ·
science-six-principles-card.svg · moves-five-moves-poster.svg ·
ai-camera-painting.svg · denmark-trivsel-gap.svg.

They are vectors: edit text/colours directly in the SVG files, and they print at
any size. The six-principles card and five-moves poster are designed to double
as A4 staffroom posters. The Trivsel Gap chart uses the actual TrivselsLUP
figures (just under 4/5 personal and social; 3.24/5 academic) — if you replace
any chart, keep it tied to real data or label it conceptual.

To swap one for a photograph: drop the photo in `assets/images/` and change the
`<img src>` in the matching `<figure>`; keep meaningful alt text and the caption.

## Reading modes

The booklet opens in **book mode** on desktop: one section per page, flipped with
the on-screen arrows, ←/→ keys, or swipe. The page indicator at bottom centre
shows position; the nav button toggles back to a continuous **scroll view**
(the preference is remembered). On narrow screens it always scrolls. Printing
always uses linear flow regardless of mode.

## Printing / exporting to PDF

1. Open `index.html` in Chrome or Edge.
2. Print → Destination: *Save as PDF*.
3. Enable **Background graphics** (keeps the cover, stat panels, and labels).
4. Margins: *Default*. Paper: A4. Scale: 100%.
5. Save into `exports/` with a dated filename.

The print stylesheet handles page breaks before each article, prevents breaks
inside boxes/quotes/checklists, hides navigation, and prints source URLs as
footnote-style text. Archive `<details>` sections open automatically when printing
(via script.js; if JavaScript is disabled, open them manually first).

## Updating evidence

- New claim → add the inline citation, the evidence tag, and a line in `#sources`.
- Uncertain claim → use `tag-inference` or wrap it in a `<div class="research-gap">`.
- The project's outstanding sourcing work is listed in `../sources/Sources-Still-Needed.md`.

## What still needs review

- **Images:** all eight are briefs/placeholders awaiting creation or selection.
- **Local data:** the "measure your own Trivsel Gap" prompts could later include
  the school's actual survey results.
- **Voice pass:** a human read-through for tone (the vault's `Style-Guide.md`
  defines the register: measured, evidence-led, no hyperbole).
- **Page count check:** after image insertion, re-print and confirm ~50 pages;
  trim the Tools or Archive sections first if over.

## Expanding later

The vault one folder up holds the full-length material behind every article
(Parts I–VII, the TOK appendices A1–A6, transcripts, and the archive). The
booklet itself stays self-contained — expansions should be woven in as new
articles, not as pointers to the vault. Natural expansions: a Part II
competency series, a staff-CPD edition of Articles 4–6, a student-facing
study-skills mini-zine from the Tools section, and a TOK-department edition
built from Appendix A1–A6. Add new articles as new `<section class="article page">`
blocks and a row in the table of contents.

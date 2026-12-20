# Lumora

A responsive, static study app built from the supplied Lumora design references and the two supplied question banks.

## Open the app

Open `index.html` in a modern browser. No package install, account, paid service, or network connection is required.

## Project files

- `index.html` — app entry point.
- `styles.css` — responsive layout, theme, and visual styles.
- `app.js` — navigation, training, exams, progress, and local storage.
- `public/data.js` — the supplied question banks and source metadata.
- `public/assets/` — the optimized Lumora background and book illustration.
- `OPTIMIZATION-REPORT.md` — file-size measurements and browser verification results.

## What's included

- Homepage, searchable materials, challenge cards, and two subjects.
- Four in-page subject sections: content, training, exams, and progress.
- Arabic and English interface labels, RTL/LTR layout, and dark mode.
- Theory-based practice, randomized exams, corrections after submission, and progress based on completed activity.
- Activity history is kept in this browser's local storage and remains separate for each subject.

## Source coverage

The supplied PDFs are question banks rather than full lecture notes. The app uses their extracted questions and answer keys. Expert Systems follows the lecture group labels in its PDF. Data Engineering has no stated unit boundaries, so its multiple-choice items are shown in five groups of 30 in source order; its true/false items remain a separate source-order review set. Essay prompts without supplied answers are labeled as prompts only. One Expert Systems MCQ has an answer key that conflicts with its choices; it is visible with a review note and excluded from practice scoring.

Course questions remain in the English wording used by the supplied PDFs; the surrounding interface is available in Arabic and English.

## Optimization and verification

See [OPTIMIZATION-REPORT.md](OPTIMIZATION-REPORT.md) for the before-and-after sizes, image formats, load measurement, and responsive test results.

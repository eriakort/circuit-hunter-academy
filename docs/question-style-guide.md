# How test questions are posed

This guide describes the question style the teacher wants for the test question bank. It is based on the teacher's Computer Science set for Chapter 4 (`src/data/csCh4Questions.ts`, 100 questions). Use it when adding questions to any non-Italian subject.

## The question (stem)

- **Write a full, self-contained question.** Use a complete sentence ending in "?", and never a fragment such as "Multitasking means…". Name the setting so the question can be read alone, for example "…in a modern operating system?" or "…in a graphical user interface?"
- **Use the recurring question openers**, keeping both languages parallel:

  | Purpose | English | Italian |
  |---|---|---|
  | Definition | What is…? / What is meant by…? / What does … mean? | Che cos'è…? / Che cosa si intende per…? / Che cosa significa…? |
  | Function | What is … used for? / What does … do? | A che cosa serve…? / Che cosa fa…? |
  | Contrast | What is the difference between X and Y? | Qual è la differenza tra X e Y? / Quale differenza c'è tra X e Y? |
  | Reason | Why…? | Perché…? |
  | Identification | Which…? / How do you…? | Quale…? / Come si…? |

- **Ask contrast questions often.** About one in five questions compares two or more related ideas: foreground and background, RAM and mass storage, copy and cut, Save and Save As, absolute and relative paths, freeware and open source.
- **Give the technical term alongside the everyday term.** The teacher's Italian stems give the standard English IT term next to the Italian one, for example "il boot process (procedura di avvio)", "la clipboard (Appunti di sistema)" and "videoscrittura (word processor)". The English stems give the plain synonym, for example "Recycle Bin (or Trash)" and "shortcut (or alias)".
- **Name the platform for keyboard shortcuts**, for example "Ctrl + Z on Windows/Linux" or "Command (⌘) in macOS".
- **Mention "according to the chapter"** (*secondo il capitolo*) when the answer is the book's specific value or wording, such as the 9.81 m/s² accelerometer reading.

## The options

- **Give exactly four options (A–D), with one correct.** The app shuffles the options on screen, and the correct one is stored first in the data.
- **Make the correct option a complete definition, not just a keyword.** It may include "e.g." / "es." examples or a clarifying parenthesis, for example "(or restores its prior size)" or "(e.g., Save As, Print, or Settings)".
- **Mix the distractors:**
  - one or two *plausible confusions* from the same topic, such as swapping the two sides of a contrast ("Cut-and-paste duplicates…; copy-and-paste deletes…");
  - one or two *clearly wrong* options that reuse vocabulary from elsewhere in the chapter, for example "A type of network cable used to connect servers" or "To calculate geographic position via GNSS satellites". These reward understanding over guessing and reinforce the rest of the chapter;
  - for contrast questions, "There is no difference between the two" is a standard distractor.
- **Keep the options parallel in form** (all noun phrases, or all "To …" purposes) and make each one distinct in both languages.

## The explanation (`why`)

- **Give a one-line answer summary in each language** (*risposta sintetica*) that restates the correct answer in compressed form, for example "Moving updates the folder pointer; copying duplicates data across clusters." Don't add new information; it confirms the key idea.

## Both languages

- **Write the English and Italian versions to match exactly**: the same question, the same options in the same order, and the same answer.
- **Keep each language consistent with the rest of the app**: English text in English, and Italian text in Italian, except for the standard technical terms described above.

## Where questions go

- **File each question under the mission that teaches its topic**, so it appears in that chapter's test category. For Chapter 4: `a4m1` covers the operating system (kernel, processes, threads, boot, memory, drivers, OS types); `a4m2` covers files, folders and the GUI; `a4m3` covers apps, sensors, GNSS, software development and licences.
- **Record the source** in `bookRef`, for example `Cap. 4, domanda 12`.

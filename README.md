# Special Senses

A bilingual (Persian/English) study portal for the eye and the ear across anatomy, histology, and embryology. It follows the lectures of **Dr. Somaye Fallahnezhad**, Department of Anatomical Sciences, School of Medicine, Semnan University of Medical Sciences (SEMUMS).

**Live site:** https://shayanzahmatkesh.github.io/specialsences/

**Offline copy:** [GitHub Releases](https://github.com/shayanzahmatkesh/specialsences/releases) — or download the repository as a ZIP from GitHub (Code → Download ZIP), unzip it, and open `index.html` — or serve the folder locally (below). Flashcards, games, and the PDFs work without a connection; YouTube videos need one.

## What's inside

1. Chapter 1: Anatomy of the Eye I — Eyeball, Coats and Contents
2. Chapter 2: Anatomy of the Eye II — Orbit, Eyelids, Conjunctiva, Lacrimal Apparatus and Extraocular Muscles
3. Chapter 3: Vessels and Nerves of the Eye, Ciliary Ganglion and Visual Pathway
4. Chapter 4: Histology of the Eye
5. Chapter 5: Anatomy of the Ear 1 — External and Middle Ear
6. Chapter 6: Anatomy of the Ear 2 — Inner Ear and Auditory/Vestibular Pathways
7. Chapter 7: Histology of the Ear
8. Chapter 8: Embryology of the Eye and Ear

Across the 8 modules: **90 sections, 346 captioned figures, and 313 questions** with descriptive answer keys, an exam-eve summary at the end of every module, 16 curated YouTube videos, spaced-repetition flashcards (SM-2) built from every question and summary, a small games room, and an interactive mindmap.

## Print editions

In `exports/`:

- `special_senses_complete_guide_fa.pdf` — the full Persian guide with questions and answer keys
- `special_senses_handout_fa.pdf` — lessons and summaries only
- `special_senses_questions_fa.pdf` — question bank with answer keys
- `special_senses-ch01.pdf` … `special_senses-ch08.pdf` — one PDF per module, with its questions

The PDFs are typeset with the SEMUMS design studio: A4, clickable table of contents and bookmarks, studio cover, session covers, header, and footer.

## Running it locally

```bash
git clone https://github.com/shayanzahmatkesh/specialsences.git
cd specialsences
python -m http.server 8000
```

Then open `http://localhost:8000`. It is plain HTML, CSS, and JavaScript — no build step.

## Credits

- **Instructor:** Dr. Somaye Fallahnezhad
- **Authors:** Shayan Zahmatkesh
- **Course notes channel:** [@semums_med59jozve](https://t.me/semums_med59jozve)

For educational use. Please credit the authors and instructor if you reuse any part of it.

# Special Senses

A bilingual (Persian/English) study portal for the special senses — the eye and the ear, across anatomy, histology, and embryology. Based on the lectures of **Dr. Somaye Fallahnezhad**, Department of Anatomical Sciences, School of Medicine, Semnan University of Medical Sciences (SEMUMS).

**Live site:** https://shayanzahmatkesh.github.io/specialsences/

## Modules

1. Anatomy of the eye I — eyeball, its layers and contents
2. Anatomy of the eye II — orbit, eyelids, conjunctiva, lacrimal apparatus, extraocular muscles
3. Vessels and nerves of the eye, ciliary ganglion, visual pathway
4. Histology of the eye
5. Anatomy of the ear I — external and middle ear
6. Anatomy of the ear II — inner ear, auditory and vestibular pathways
7. Histology of the ear
8. Embryology of the eye and ear

Across the eight modules: **90 sections, 346 captioned figures, and 313 basic-science questions** with full descriptive answer keys. Each module ends with an exam-eve summary, and the whole course is also drawn as an interactive mindmap.

A companion project, the [Extraocular Muscles 3D Simulator](https://github.com/shayanzahmatkesh/extraocular-muscles-simulator-fallahnezhad), lets you pull each extraocular muscle and watch the globe move — useful alongside module 2.

## Print editions

In `exports/`:

- `special_senses_complete_guide_fa.pdf` — complete guide with questions
- `special_senses_handout_fa.pdf` — lessons only
- `special_senses_olumpaye_questions_fa.pdf` — basic-science questions with answer keys

## Running it locally

```bash
git clone https://github.com/shayanzahmatkesh/specialsences.git
cd specialsences
python -m http.server 8000
```

Open `http://localhost:8000`. The site is static HTML/CSS/JavaScript with a minimal pink theme and self-hosted Vazirmatn type.

## Credits

- **Instructor:** Dr. Somaye Fallahnezhad
- **Author:** Shayan Zahmatkesh
- **Course notes channel:** [@semums_med59jozve](https://t.me/semums_med59jozve)

For educational use. Please credit the author and instructor if you reuse any part of it.

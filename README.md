# Ubuntu Green Solutions — Website (Improved)

## What I fixed (minimal changes)
- Added explanatory code comments in HTML/CSS/JS for clarity (no structural changes).
- Ensured CSS and JS have header comments and section notes.
- Added `docs/proposal_outline.md` with a short project proposal scaffold.
- Expanded README with instructions, file structure, and notes about images & references.
- Kept original content and assets intact; changes are minimal and non-destructive.

## How to view
1. Open `index.html` in your browser OR use VS Code Live Server for auto-reload.
2. Replace placeholder images in `assets/img/` with licensed images and update `docs/references.txt` with Harvard citations if required.

## File structure (improved)
```
ubuntu-green-site/
├─ index.html
├─ about.html
├─ projects.html
├─ volunteer.html
├─ donate.html
├─ blog.html
├─ contact.html
├─ privacy.html
├─ terms.html
├─ assets/
│  ├─ css/styles.css
│  ├─ js/script.js
│  └─ img/ (images used by the site)
├─ docs/
│  ├─ proposal_outline.md
│  └─ references.txt
└─ README.md
```

## Notes on images
- The folder `assets/img/` contains images. Make sure filenames do not contain parentheses or extra spaces for cross-platform compatibility.
- Example: rename `download (1).jpg` to `Program Lead` and update HTML if necessary.

## Next steps you may want me to do (optional)
- Create a full Word/PDF proposal document and place it in `/docs`.
- Add Harvard-style formatted `references.txt` entries for all images and external content.
- Integrate PayFast sandbox for donations (Part 3).

---
Original README (kept below):



# Ubuntu Green Solutions — Static Website (Part 1 foundation)

This repo contains a static HTML/CSS/JS starter site for **Ubuntu Green Solutions** to satisfy Part 1 (foundation) of your PoE.
It includes:
- Multi-page structure and navigation
- Accessible, responsive layout
- Forms with client-side validation placeholders
- Placeholder assets and links to replace in Part 2/3

## File structure
```
/
├─ index.html
├─ about.html
├─ projects.html
├─ volunteer.html
├─ donate.html
├─ blog.html
├─ contact.html
├─ privacy.html
├─ terms.html
├─ sitemap.xml
└─ assets/
   ├─ js/script.js
   └─ img/ (placeholders)
```

## Getting started
- Open `index.html` in your browser, or use a local server (e.g., VS Code Live Server).
- Edit text content per project brief (About, Projects, etc.).
- Replace placeholder images in `assets/img/` with licensed images you cite.
- In Part 3, replace the donate placeholder with real **PayFast** integration.

## Accessibility
- Skip link, semantic HTML, labelled forms, responsive nav, focus styles.
- Validate with Lighthouse/axe and WCAG 2.1 AA considerations.

## SEO
- Descriptive titles, meta description/keywords, Open Graph tags, canonical URL.
- Add unique titles & descriptions per page and update `og:image`.

## Harvard referencing (IIE-adapted)
- Cite **images/logos**, **code snippets**, and **text** used from external sources.
- Keep references in this README for Part 1 and update as you progress.
- Example (image):
  - Photographer/Creator (Year) *Title of image*. Available at: URL (Accessed: Day Month Year).
- Example (code):
  - Author/Org (Year) *Snippet or tutorial title*. Repository/Website. Available at: URL (Accessed: Day Month Year).

## Changelog
- 2025-08-26: Initial scaffold created.

## Notes
- When moving to WordPress (Part 3), you can port this structure into a theme or use a page builder while keeping accessibility/SEO.


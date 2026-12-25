# Portfolio of Shivam Kumar Singh

Built with [Academic Pages Astro](https://github.com/arghyadipchak/academicpages-astro) (MIT licence, see LICENSE).

## How to edit

- Page text: `src/content/pages/` (one file per menu item; `about.md` is the home page)
- Name, links, photo: `src/data/siteConfig.ts`
- Menu: `src/data/navigation.ts`
- Profile photo: replace `public/images/profile.png`
- CV download: replace `public/files/Shivam-Kumar-Singh-CV.pdf`

## Add a photo to a page

Upload it to `public/images/work/` (or `research/`, `conferences/`, `certificates/`), then add this line to the page:

    ![Short caption](../images/work/photo-name.jpg)

Each saved change on the `main` branch updates the website automatically.

## Research and conference pages

- One file per project: `src/content/research/` (`order` sets the position in the list)
- Conference detail pages: `src/content/pages/conferences/`
- Research figures: `public/images/research/`
- CV page shows images of the PDF (`public/images/cv-*.jpg`), so replace those too when the CV changes.

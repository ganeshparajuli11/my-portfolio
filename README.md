# Ganesh Parajuli — Portfolio

Personal portfolio of Ganesh Parajuli, designer and web developer.

Built with **React 19, TypeScript, Vite** and **GSAP** (ScrollTrigger, SplitText) with **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Where things are

| Path | What |
| --- | --- |
| `src/data.ts` | All content: bio, experience, projects, skills, research, links. Edit copy here. |
| `src/components/` | One component per section (Hero, About, Marquee, Experience, Work, Social, OpenSource, Skills, Research, Contact). |
| `src/lib/gsap.ts` | GSAP plugin registration and shared motion media queries. |
| `src/lib/blob.ts` | Generates the organic blob shapes and the looping ring paths used in Skills. |
| `src/styles.css` | Design tokens (palette, type) and all styles. |
| `public/work/`, `public/social/` | Website screenshots (1280 × 800) and social media graphics, as WebP. |
| `public/` | Portraits, CV, research paper PDF, favicon, social preview image. |

## Motion and accessibility

- Every animation runs inside `gsap.matchMedia()`; visitors with *reduce motion* turned on get a static, fully readable page (no pinning, no smooth scroll).
- Display type is real text (Bagel Fat One), not images, so it is selectable, searchable and read by screen readers.
- The Skills poster is SVG text; a plain list of the same skills sits under it and in screen-reader-only markup.

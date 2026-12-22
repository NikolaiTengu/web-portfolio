# Marlowe Ian Jumagbas: portfolio

A remake of [NikolaiTengu/web-portfolio](https://github.com/NikolaiTengu/web-portfolio). The original was a Next.js dashboard. This one is a single scrolling page in Vite and React, with a look inspired by the [Persona 3 Reload website](https://asia.sega.com/p3r/en/): deep blue water, big type and colour that shifts as you scroll.

It is inspired by that site, not copied from it. The code and water shader were made for this project, and no SEGA or ATLUS files are included.

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs oxlint |

## What's on the page

- **Intro:** a clock runs up to midnight while the water rises. It plays once per browser session; click to skip.
- **Hero:** his name over animated water that reacts to the pointer, with Mejiro Dober floating in it.
- **About:** background, internship and current focus.
- **Projects:** scrolls sideways on wide screens, and the page takes on each project's colour. Click one for details.
- **Skills:** pick a category to see the tools in it.
- **Off hours:** music, anime and games.
- **Contact:** links, plus a live bar showing Philippine time and when messages get answered.

Visitors who prefer reduced motion get a still version with no intro, normal scrolling and a plain project list.

## Change the content

Most text lives in [`src/data.ts`](src/data.ts): links, projects, skills, music, anime, games and reply hours. The bio and internship are in [`src/sections/About.tsx`](src/sections/About.tsx).

To add a project:

1. Put a screenshot in `public/projects/`.
2. Add an entry to `projects` in `src/data.ts`, with a `color` for the page background.
3. Update the short intro under the Projects heading in `src/sections/Projects.tsx`.

To add an album or anime, put a square image in `public/covers/` as `.webp` and add a `cover(title, by, filename)` line.

Colours and fonts are set at the top of [`src/index.css`](src/index.css).

## Built with

- [Vite](https://vite.dev), [React](https://react.dev) and TypeScript
- [Tailwind CSS](https://tailwindcss.com) for styling
- [shadcn/ui](https://ui.shadcn.com) for the dialog, tabs, mobile menu and buttons
- [GSAP](https://gsap.com) for scroll and intro animation
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- A small WebGL shader for the water, in [`src/components/Water.tsx`](src/components/Water.tsx)
- [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk), self-hosted

## Deploy

It is a static site. On Vercel, Netlify or Cloudflare Pages, use `npm run build` as the build command and `dist` as the output folder.

## Credits

Graduation portrait by Pic a Portrait. Mejiro Dober is from Umamusume: Pretty Derby, © Cygames. Album and anime artwork belongs to its respective owners. Persona 3 Reload is a trademark of ATLUS and SEGA; this is a personal fan-inspired project with no affiliation.

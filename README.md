# Portfolio

A single-page personal portfolio built with Next.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # then open http://localhost:3000
```

## Edit your content

**Almost everything is in one file: [`src/data/site.ts`](src/data/site.ts).**

| I want to…                         | Do this                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------- |
| Change my name, role or intro      | Edit `site.name`, `site.role`, `site.summary`                           |
| Change my email, GitHub, LinkedIn  | Edit `site.email`, `site.github`, `site.linkedin` (empty = hidden)      |
| Change your photo                  | Replace `public/portrait.jpg` (portrait, about 4:5), or set `site.photo` |
| Change the Contact background      | Replace `public/contact.jpg` (wide), or set `site.contactPhoto` (`""` = none) |
| Add a Resume button                | Put the PDF in `public/`, then set `site.resume: "/resume.pdf"`         |
| Add a project / job / course       | Copy an existing `{ ... }` block in that list and edit it               |
| Remove an item                     | Delete its `{ ... }` block                                              |
| Hide a whole section               | Make its list empty: `[]` (the nav link disappears too)                 |
| Add certificates or awards         | Fill the `achievements` list (section appears automatically)            |
| Change the availability line       | Edit `site.status` (empty = hidden)                                     |
| Reorder sections                   | Move a line in the `sections` list in `src/app/page.tsx`                |
| Change the first-visit theme       | Edit `site.defaultTheme` (`"dark"`, `"light"` or `"system"`)           |
| Change colours                     | Edit `--accent` to `--accent-4` at the top of `src/app/globals.css`. Skill groups use them in order, and project tags match their skill group |

## What moves

- **Page load:** the header drops in, your name rises word by word, then the rest of the intro follows.
- **Hero background:** a dot grid that brightens around the cursor and ripples slowly on its own (`src/components/ui/DotField.tsx`).
- **Typing line:** "Currently focused on ..." cycles through `site.focus` in `site.ts` (use `[]` to hide it).
- **Sections:** the title slides in, a short accent line draws, and rows come in one after another.
- **Projects:** a soft light follows the cursor over each row; filtering by technology animates the list.
- **Education:** a timeline whose line fills as you scroll and lights each step.
- **Header:** turns solid once you scroll, a pill slides under the current section, and a progress line shows how far down you are.
- **Contact:** a Copy email button that confirms with "Copied"; a back-to-top button appears after you scroll.

All motion switches off for visitors whose device asks for reduced motion.

The page ships with an **empty Experience list** so it stays hidden until you have something to add. An example is commented out in `site.ts`.

## Before you publish

- Add your GitHub link in `site.ts` (`site.github`) when you have one.
- Check the college name and years under `education`.
- Add GitHub / live links to your projects (the two lines are commented out in the first project).

## Project layout

```
src/
  data/site.ts          ← all your content (edit this)
  app/
    page.tsx            ← section order
    layout.tsx          ← fonts and page title
    globals.css         ← colours and base styles
  components/           ← one file per section (rarely need editing)
    ui/                 ← shared pieces: Section wrapper, icons
public/                 ← photo, resume PDF, favicon assets
```

## Deploy

Push to GitHub and import the repository on [Vercel](https://vercel.com/new). No settings need changing.

# Happy Birthday Noch SreyPhatt (06 . 01 . 2027)

A dreamy pink & cream-blush **floral & retro pixel** birthday gift website for **Noch SreyPhatt**, built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react, and canvas-confetti. Mobile-first (`360px–430px`), single light theme, configured with `base: './'` and relative `./images/photo-XX.webp` paths for GitHub Pages and Vercel.

## Features

- Sealed wax-heart floral envelope intro & blooming pastel flower explosion
- Playful retro `WISH.EXE` popup stack & `LOADING.EXE` tap-to-load bar
- Pixel meadow birthday scene with bouncy app icons:
  - **រូបភាព** — swipeable Polaroid photo stack + full-screen lightbox (12 WebP photos)
  - **ភ្លេង** — spinning vinyl player with built-in Web Audio music-box chime (or optional `public/music.mp3`)
  - **សំបុត្រ** — pastel lined-paper Khmer typewriter love note
  - **កាដូ** — spotlight portrait with party hat, orbiting traits, pixel cake & confetti

## Customize

Edit `src/data/birthdayConfig.ts` to update `recipientName`, `birthdayDateISO`, `dateBadge`, `shortLetterLines`, `traits`, `photos`, `highlightPhotoIndex`, or `optionalAudioPath`. To use a custom song instead of the music-box chime, place an MP3 at `public/music.mp3` and rebuild.

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Deploy to GitHub Pages

```bash
cd D:\all_programming\antigravity\mygfbirthday_web\site
git init -b main
git add .
git commit -m "Birthday site for Noch SreyPhatt"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

In **Settings -> Pages -> Build and deployment -> Source**, choose **GitHub Actions**. `.github/workflows/deploy.yml` runs `npm ci && npm run build` and deploys `dist/` automatically on pushes to `main`.

## Deploy to Vercel

Import the GitHub repo in Vercel with Framework **Vite**, Build Command `npm run build`, and Output Directory `dist` (set Root Directory to `site` if pushing the parent folder).

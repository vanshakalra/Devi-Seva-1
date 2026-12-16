# Devi Seva – volunteering page

Vite + React 18 + TypeScript. Desktop (1920 frame, scales fluidly) and mobile (360 frame, below 900px).

## Run
```
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # preview the build
```

## Deploy on Vercel
Import the GitHub repo. Framework preset: **Vite** (build `npm run build`, output `dist`). No env vars needed.

## Notes
- `vite.artifact.config.ts` is only for the single-file preview build; Vercel does not use it.
- Fedra fonts are in `src/assets/fonts`. They are commercially licensed: check the licence allows web embedding before making the repo public.
- Some images are placeholders (Life section photos, low-res Dates and Years photos); swap in finals.
- Placeholders still to supply: hero / Sadhguru video media, real batch dates and copy.

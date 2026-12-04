# EthioDrive Academy

Premium driving school marketing site built with **Next.js**, **Tailwind CSS**, **Framer Motion**, **Lenis**, and **next-intl**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en).

Optional database (booking/contact persistence):

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Edit content

| What | Where |
| --- | --- |
| Vehicles | [`data/vehicles.ts`](data/vehicles.ts) |
| Licenses | [`data/licenses.ts`](data/licenses.ts) |
| Pricing (ETB) | [`data/pricing.ts`](data/pricing.ts) |
| Students | [`data/students.ts`](data/students.ts) |
| Gallery | [`data/gallery.ts`](data/gallery.ts) |
| Reviews | [`data/reviews.ts`](data/reviews.ts) |
| Instructors | [`data/instructors.ts`](data/instructors.ts) |
| Stats | [`data/stats.ts`](data/stats.ts) |
| Library / PDFs | [`data/library.ts`](data/library.ts) + [`public/pdfs`](public/pdfs) |
| Practice quiz questions | [`data/quizzes/`](data/quizzes/) (topic files) and [`data/quizzes.ts`](data/quizzes.ts) re-exports |
| Road signs (learn + sign quiz) | [`data/road-signs.ts`](data/road-signs.ts) + sign images in [`public/images/signs/`](public/images/signs/) |
| Phone / email / branches | [`lib/site-config.ts`](lib/site-config.ts) |

## Translations

- Locales: `en` (default), `am`, `om`, `ti`
- Files: [`messages/en.json`](messages/en.json), [`messages/am.json`](messages/am.json), [`messages/om.json`](messages/om.json), [`messages/ti.json`](messages/ti.json)
- Strings marked with `// TODO: native review` in locale patches need a native speaker pass
- Language choice is remembered in `localStorage` (`ethiodrive-locale`)

## Images to replace

Swap Unsplash URLs for your photography. Key slots:

1. Home hero car image — `components/sections/hero.tsx`
2. Why-us bento tiles — `components/sections/why-us.tsx`
3. Vehicle photos — `data/vehicles.ts` → `images[]`
4. License card images — `data/licenses.ts` → `image`
5. Instructor portraits — `data/instructors.ts` → `photo`
6. Student portraits — `data/students.ts` → `photo`
7. Gallery set — `data/gallery.ts`
8. Classroom hero — `app/[locale]/classroom/page.tsx`
9. Library covers — `data/library.ts` → `cover`

Prefer placing final assets under `public/images/` and updating paths accordingly.

Road sign placeholders (replace these): `public/images/signs/stop.svg`, `yield.svg`, `no-entry.svg`, `speed-50.svg`, `curve.svg`, `pedestrian.svg`, `children.svg`, `parking.svg`, `hospital.svg`, `fuel.svg`.

## PDFs

1. Drop files into `public/pdfs/`
2. Register them in `data/library.ts` (`pdf` path, cover, title, description)

Placeholder PDFs currently ship for the reader UI.

## Practice quizzes (and road signs)

- Edit practice quiz topics in `data/quizzes/` (one file per topic) and `data/quizzes/index.ts`. Each question needs localized `prompt`, `choices`, `answerIndex`, and optional `explanation`. Re-export is provided by `data/quizzes.ts`.
- Road sign entries: `data/road-signs.ts` (group: `warning` | `regulatory` | `information`, localized `name`/`meaning`, `imagePath`). Replace placeholder SVGs in `public/images/signs/` with approved/licensed assets (keep filenames/paths in sync or update data).
- **TODO-VERIFY policy:** content marked `TODO-VERIFY` (and machine-assisted translations) must be reviewed by an instructor/native speaker before production use.
- Practice results/attempt summaries are stored in `localStorage` (keys under `ethiodrive-quiz-results*`).

## Booking

- UI: multi-step wizard at `/[locale]/booking`
- Still posts `{ phone, courseId, branchId }` to `/api/booking`
- Schedule is confirmed by staff callback (not stored in DB yet)

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm run lint` — ESLint

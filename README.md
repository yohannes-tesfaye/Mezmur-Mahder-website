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
| Quiz questions | [`data/quizzes.ts`](data/quizzes.ts) |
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

## PDFs

1. Drop files into `public/pdfs/`
2. Register them in `data/library.ts` (`pdf` path, cover, title, description)

Placeholder PDFs currently ship for the reader UI.

## Quiz questions

Edit `data/quizzes.ts`. Each topic needs `id`, `title`, `description`, and `questions` with `prompt`, `choices`, and `answerIndex`. Last results save to `localStorage` under `ethiodrive-quiz-results`.

## Booking

- UI: multi-step wizard at `/[locale]/booking`
- Still posts `{ phone, courseId, branchId }` to `/api/booking`
- Schedule is confirmed by staff callback (not stored in DB yet)

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm run lint` — ESLint

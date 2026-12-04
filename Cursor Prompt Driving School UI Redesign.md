# Cursor Prompt: Driving School UI Redesign

## Role and goal

You are a senior front-end engineer and creative developer. I have an existing driving school management website. The structure and booking logic already exist, but the UI is broken, ugly, not responsive, not mobile friendly, and has no animations. Redesign and rebuild the UI layer only. Do not rewrite or break the existing booking functionality. Inspect the current codebase first, keep the existing framework and routing, and refactor into a clean, scalable file structure.

The finished site must feel like an Awwwards-level experience: immersive, elegant, cinematic, and memorable, with large automotive imagery, smooth scroll, and meaningful motion. I will attach reference website screenshots. Match their layout rhythm, typography feel, spacing, and interaction style, but do not copy their branding, text, or assets.

## Tech and tooling

- Keep the current framework. If it is React or Next.js, continue with it. Use TypeScript if the project already does.
- Styling: Tailwind CSS with a small design token layer (colors, spacing, radii, fonts) defined once in the config and CSS variables.
- Animation: use Framer Motion only. Do not add GSAP. Use it for page transitions, scroll-triggered reveals, staggered lists, hover and tap interactions, shared layout transitions, parallax, and animated counters.
- Smooth scrolling: add Lenis, wired to respect reduced motion.
- Localization: use react-i18next (or next-intl if this is Next.js). Languages: English, Amharic, Afaan Oromo, and Tigrinya.
- Icons: lucide-react. Map: Leaflet with OpenStreetMap tiles, so no API key is needed.
- Respect the prefers-reduced-motion setting everywhere by disabling parallax and large movements.

## Design direction

- Mood: premium, cinematic, confident. Think high-end automotive brand, not a generic school template.
- Dark hero sections with full-bleed car imagery and video-like motion, balanced with clean light sections for readability.
- One strong accent color, chosen to suit the references, plus neutral grays. Check contrast for accessibility.
- Typography: one expressive display font for headings and one clean sans for body. Use fluid type sizes with clamp so text scales smoothly from phone to desktop.
- Generous whitespace, large imagery, oversized section numbers or labels, subtle grain or gradient overlays.
- Custom cursor on desktop only, with a hover state on interactive elements. Disable it on touch devices.
- Skeleton loaders or blur-up placeholders for images, and an elegant intro loader on first visit.

## Responsiveness requirements

- Mobile first. Design for 360 px width up, then scale to tablet, laptop, and large desktop.
- No horizontal scrolling at any width. No overlapping or clipped text.
- Touch targets at least 44 px. Sticky bottom bar on mobile with a Book Now button.
- Navigation: full header on desktop, animated full-screen menu on mobile with staggered links and a language switcher inside.
- Use responsive images with proper sizing, lazy loading, and modern formats.
- Test and fix the layout at 360, 390, 768, 1024, 1280, and 1536 pixels wide.

## Pages and sections

Build these routes, all sharing a common header, footer, page transition, and smooth scroll.

### 1. Home

- Immersive hero with large headline, short subline, a Book Now button, and a secondary Contact button. Layered parallax car imagery and a subtle scroll cue.
- Animated stats strip: students trained, years of experience, pass rate, vehicles. Counters animate when scrolled into view.
- Vehicle teaser: a horizontal, draggable carousel of car cards.
- License types preview with a link to the full page.
- Pricing preview, display only.
- Gallery teaser with a masonry grid.
- Reviews carousel.
- Final call to action band, then footer.

### 2. Vehicles

- Filter chips with animated layout transitions: All, Manual, Automatic, Motorbike, Other.
- Grid of vehicle cards with large photos, name, transmission type, and a short tag line.
- Clicking a card opens a detailed view, either as a shared-layout expanded modal or a dedicated route. Show an image gallery, transmission type, engine and seats, which license category it is used for, what lessons it suits, and a Book This Vehicle button that goes to the existing booking flow with the vehicle preselected.
- Smooth image zoom on hover and a swipeable gallery on mobile.

### 3. License types

- Clear, elegant cards for each license category the school offers, for example motorbike, private car, and any commercial or heavy categories I list in the data file.
- Each card shows the category name, who it is for, minimum age, what vehicles it covers, requirements, and duration. Expandable details with smooth accordion animation.
- Display only, with a Book Now button on each card.

### 4. Pricing

- Display only. No payment or cart logic.
- Pricing cards for packages, with one highlighted as most popular. Show price in Ethiopian birr, a short feature list, and two buttons: Book Now and Contact Us.
- Animated toggle for package categories such as car, motorbike, and refresher lessons.
- All prices live in a single data file so I can edit them easily.

### 5. Students

- A section to browse students and graduates: photo, first name, license obtained, and a short success note. Use placeholder data in a data file.
- Grid with hover reveal, plus a featured graduate spotlight.

### 6. Gallery

- Masonry gallery of images for students, vehicles, classroom, and exams, with filter tabs for each category.
- Lightbox with keyboard navigation, swipe on mobile, and animated open and close.

### 7. Classroom

- Page presenting the classroom and theory sessions: schedule, instructors, what is taught, and photos.
- Sub-sections for Exams information and what to expect on test day.

### 8. Read online

- A learning library page listing study materials such as the highway code, road signs, and driving theory.
- Each item has a cover, title, description, a Read Online button, and a Download PDF button.
- Build an in-page PDF reader using react-pdf or an embedded viewer, with page navigation, zoom, and a full-screen option, and a fallback to the browser's native viewer.
- PDFs are stored in a public folder and listed in a data file.

### 9. Quiz and exams

- Simple, clean quiz page. Pick a topic, answer multiple-choice questions one at a time with animated transitions, a progress bar, and instant or end-of-quiz feedback.
- Results screen with the score, grade, a breakdown of right and wrong answers, and a Retry button.
- Save the last results in local storage so I can check my grades. Nothing more complex than that.
- Questions live in a JSON data file, so I can add more.

### 10. Reviews

- Review cards with name, rating stars, and text, shown in a smooth carousel on the home page and a full grid on its own section or page.

### 11. Contact

- Elegant contact page with a short form (name, phone, message), phone, email, working hours, and social links.
- Interactive map using Leaflet showing the school location, with a custom marker and a Get Directions link that opens the maps app.
- Form validation with friendly inline errors and an animated success state. Wire it to the existing contact or booking endpoint if one exists, otherwise leave a clearly marked placeholder.

### 12. Footer

- Large, refined footer with the logo, quick links, license types, contact info, language switcher, social links, and a back-to-top button. Animated link hover states.

## Localization

- Languages: English (en), Amharic (am), Afaan Oromo (om), Tigrinya (ti). English is the default.
- Put every visible string in translation files, one JSON file per language, split by page namespace (common, home, vehicles, licenses, pricing, contact, quiz). No hard-coded text in components.
- Language switcher in the header, the mobile menu, and the footer. A compact dropdown with the native language names: English, አማርኛ, Afaan Oromoo, ትግርኛ.
- Remember the choice in local storage and detect the browser language on first visit.
- Load the Ethiopic font for Amharic and Tigrinya (Noto Sans Ethiopic or Abyssinica SIL) and make sure line heights and font sizes still look right in those scripts.
- Format numbers, dates, and birr prices consistently through one helper.
- Provide complete English strings first, then best-effort translations for the other three. Mark any translation I should have a native speaker review with a TODO key.

## File structure

Organize the project cleanly, adapting names to the current framework:

- `src/app` or `src/pages`: routes for home, vehicles, licenses, pricing, students, gallery, classroom, read-online, quiz, reviews, contact.
- `src/components/layout`: Header, MobileMenu, Footer, PageTransition, SmoothScroll, Cursor, LanguageSwitcher, StickyBookBar.
- `src/components/sections`: Hero, StatsStrip, VehicleCarousel, LicensePreview, PricingPreview, GalleryTeaser, ReviewsCarousel, CTABand.
- `src/components/ui`: Button, Card, Badge, Accordion, Modal, Lightbox, Tabs, Input, SectionHeading, Reveal, Skeleton.
- `src/components/features`: VehicleFilter, VehicleDetail, PdfReader, QuizEngine, ContactForm, MapView.
- `src/data`: vehicles, licenses, pricing, students, gallery, reviews, library, quizzes (JSON or TS files, all easy to edit).
- `src/locales`: en, am, om, ti.
- `src/lib`: motion variants, i18n setup, formatters, constants.
- `src/hooks`: useReducedMotion wrapper, useMediaQuery, useLocalStorage.
- `public/images`, `public/pdfs`, `public/fonts`.
- Keep the existing booking components and API calls intact. Only restyle them and wrap them in the new layout.

## Motion and interaction spec

- Define shared Framer Motion variants once in `lib/motion`: fade-up, fade-in, stagger container, scale-in, slide-in from left and right, and a clip-path image reveal.
- Page transitions: a short curtain or fade between routes using AnimatePresence.
- Scroll reveals on every section heading, card, and image, triggered once with a small viewport margin.
- Hero: parallax on background and foreground layers using useScroll and useTransform, plus a headline that reveals line by line.
- Cards: lift and image zoom on hover, tap feedback on mobile.
- Buttons: magnetic hover on desktop, subtle press scale.
- Vehicle filter and detail view: use layout and layoutId for smooth shared-element transitions.
- Mobile menu: full-screen overlay with staggered link entrance.
- Keep animations fast (200 to 700 ms), use easing that feels premium, and never block interaction. Disable heavy motion when reduced motion is on.
- Performance: animate only transform and opacity, lazy load below-the-fold sections, and keep Lighthouse performance and accessibility above 90 on mobile.

## Content and assets

- Use placeholder content and clearly named placeholder images for now, such as high-quality automotive stock from Unsplash, so I can swap in my own photos later. List every image slot I need to replace in a short README section.
- Vehicle data fields: id, name, transmission (manual, automatic, motorbike, other), license category, engine, seats, description, images, tags.
- Keep all copy short, confident, and benefit-led.

## Accessibility and quality

- Semantic HTML, visible focus states, keyboard navigation for the menu, carousels, filters, lightbox, and quiz.
- Alt text on all images, proper ARIA for the modal, accordion, and language switcher.
- Color contrast of at least 4.5 to 1 for body text.
- No console errors or warnings, no layout shift, and the build must pass lint and type checks.

## Out of scope

- Do not add payments, user accounts, or an admin panel.
- Do not change the booking backend or database.
- No extra features beyond what is listed here.

## How to work

1. First, scan the repo and summarize the current structure, framework, and what is broken. Show me the plan before making large changes.
2. Set up the design tokens, fonts, Tailwind config, i18n, Framer Motion variants, and layout shell.
3. Build the pages in this order: Home, Vehicles, License types, Pricing, Contact, then Gallery, Students, Classroom, Read online, Quiz, Reviews.
4. After each page, check it at 360, 768, and 1280 pixels wide and fix any overflow or layout bug before moving on.
5. Finish with a README covering how to edit data files, add translations, swap images, and add PDFs and quiz questions.

## Layout and style details to follow

These are my own design preferences. Use them together with the reference screenshots.

- Mobile first, always. Design the phone layout first, then scale up to tablet and desktop. Images must adapt on tablet with no overflow, no cropping of faces or cars, and consistent aspect ratios.
- Big image sections: full-bleed, high-impact hero and feature sections built around real photography of cars, instructors, and students. Use object-fit cover with sensible focal points.
- Bento grid: use a modern bento grid layout for the "Why choose us" and core features section, and for the services and gallery teasers. Mixed-size tiles, each with an image or icon, a short title, and a line of text, with hover and scroll animations. On mobile the grid collapses into a clean single column or two-column stack.
- Meet our professional team: a structured section with instructor photos, names, roles, years of experience, and the license categories each one teaches. Use a clear hierarchy, such as a lead instructor tile followed by a grid of the others.
- Our core section: an elegant values and services section with a strong hierarchy of heading, supporting text, and details.
- Typography: a modern, aesthetically pleasing pairing. Strong display headings, comfortable body text, a clear scale from H1 down to captions, tight tracking on large headings, and balanced line lengths. Make key words in headlines visually special, for example with an accent color, italic serif contrast, or animated underline, so the text itself feels designed.
- Consistent border radius: define one radius scale in the design tokens, for example small, medium, large, and pill, and use it everywhere for cards, images, buttons, inputs, and modals. No random values.
- Fade-in on scroll: every section, heading, card, and image fades and slides in when it enters the viewport, with staggered delays inside grids. Trigger once.
- Animated mobile menu: a full-screen or slide-in menu with staggered link animations, an animated hamburger-to-close icon, and a language switcher inside.
- Confident calls to action: clear primary Book Now buttons in the header, hero, mid-page, and a sticky mobile bar. Secondary actions are visually quieter.
- Clear storytelling: the home page should flow like a story, from a bold promise in the hero, to why us, to our vehicles and license types, to our instructors, to student success and reviews, then pricing, and finally a strong call to book.
- Reusable components: build everything as small, typed, reusable components with props and variants, such as Button, Card, BentoTile, SectionHeading, Reveal, ImageFrame, and Container, so pages are assembled from the same parts. No copy-pasted markup.
- Component library: you may use shadcn/ui as the base for primitives such as dialog, accordion, tabs, dropdown, sheet, and form inputs, restyled to match this design system. Keep Framer Motion for animation.

## Booking section

- Keep the existing booking flow working and restyle it. Make it clean and mobile friendly, with a step-by-step layout: choose license type, choose vehicle or transmission, pick a date and time, enter contact details, and confirm. Show a progress indicator and animated step transitions.
- Bookings will be managed from an admin dashboard that I will build later. Do not build the admin side now. Just structure the booking data and API calls cleanly, with types for a booking, so the admin side can plug in easily.

## Reference websites

I am attaching screenshots and links of the sites I want to replicate. Study their hero composition, typography, spacing, scroll behavior, hover effects, and transitions, and reproduce that quality of feel in my own branding and content. Ask me before assuming anything unclear about the references.

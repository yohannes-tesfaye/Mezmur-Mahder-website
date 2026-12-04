// Central place for edit-able real business details.
// Values below come from the Round 2 source brief. Do not invent missing data.

export const siteConfig = {
  name: "MM Driving School",
  tagline: "Learn to drive with us",
  phone: "0221100729",
  email: "mmplc2757@gmail.com",
  address: "Adama, Ethiopia",
  mapLink: "https://maps.app.gl/GDusWvEfamXeTeFLA",
  youtube: "https://www.youtube.com/watch?v=gQ-zsVr8Xqg&t=92s",
  youtubeEmbed: "https://www.youtube-nocookie.com/embed/gQ-zsVr8Xqg?start=92",
  currency: "Birr",
  branches: [
    { id: "summit", name: "Summit", area: "Summit" },
    { id: "gerji", name: "Gerji", area: "Gerji" },
    { id: "ayat", name: "Ayat", area: "Ayat" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

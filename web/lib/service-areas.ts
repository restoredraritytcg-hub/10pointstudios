/**
 * Unpublished service-area drafts.
 * Not linked from the public site, marked noindex on the page, and omitted from the sitemap.
 * No street address, phone, reviews, or local claims beyond the areas the site already names.
 */
export const serviceAreas = {
  "the-woodlands": {
    path: "/service-area/the-woodlands/",
    title: "Websites and apps for The Woodlands | 10Point Studios",
    description:
      "10Point Studios is based in Conroe, Texas, and serves The Woodlands with websites, apps, and managed maintenance.",
    h1: "Websites and apps for The Woodlands",
    kicker: "The Woodlands",
    paragraphs: [
      "10Point Studios is based in Conroe, Texas, and serves The Woodlands. The studio designs, builds and maintains websites and apps, with design, build and managed maintenance under one roof.",
      "Web design on this site is described as custom websites for businesses in Conroe, The Woodlands and Houston: clear, fast, and mobile-first, and built to run the business. App development covers web apps with accounts, subscriptions, customer portals, and staff tools, built around how the business runs. Managed maintenance is updates, fixes, content changes, and care after launch, with one place to ask.",
      "Launch is going live with hosting, domain, and a handoff that isn\u2019t a dump of files. After that, the studio stays with the sites and apps it builds.",
      "The PBG Cards & Collectibles HTX case study notes Community Impact coverage of that shop opening near The Woodlands. The studio\u2019s own base remains Conroe.",
      "Email contact@10pointstudios.com. The studio replies within 1 business day. A Free Website Check is a 1-page report with a score out of 10 and the top 3 fixes, delivered within 2 business days.",
    ],
    caseHref: "/work/pbg-cards-htx/",
    caseLabel: "PBG Cards & Collectibles HTX case study",
  },
  houston: {
    path: "/service-area/houston/",
    title: "Websites and apps for Houston | 10Point Studios",
    description:
      "10Point Studios is based in Conroe, Texas, and serves Houston with websites, apps, and managed maintenance.",
    h1: "Websites and apps for Houston",
    kicker: "Houston",
    paragraphs: [
      "10Point Studios is based in Conroe, Texas, and serves Houston. The studio designs, builds and maintains websites and apps, with design, build and managed maintenance under one roof.",
      "Published work includes PH Restoration Labs, described on this site as a Houston card-restoration shop. That case study covers online submissions with photo uploads, a per-card quote calculator, reference-number tracking, a show calendar, a work gallery, and a moderated review form.",
      "Web design, app development, and managed maintenance are the same services described on the rest of this site. Maintenance is updates, fixes, content changes, and care for the sites and apps the studio builds, with one place to ask. Launch includes hosting, domain, and a handoff that isn\u2019t a dump of files.",
      "Email contact@10pointstudios.com. The studio replies within 1 business day. A Free Website Check is a 1-page report with a score out of 10 and the top 3 fixes, delivered within 2 business days.",
    ],
    caseHref: "/work/ph-restoration-labs/",
    caseLabel: "PH Restoration Labs case study",
  },
} as const;

export type ServiceAreaSlug = keyof typeof serviceAreas;

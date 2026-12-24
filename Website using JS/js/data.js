/* Katha Clips — Studio Configuration, Data & Inquiry Helpers (Vanilla JS) */
(function () {
  "use strict";

  const SITE_CONFIG = {
    brandName: "Katha Clips",
    tagline: "Creative visuals. Meaningful stories.",
    statement:
      "An independent creative studio shaping cinematic promotional films, motion design, and AI-assisted visual narratives for discerning brands.",
    instagramHandle: "@studio.kathaclips",
    instagramUrl: "https://instagram.com/studio.kathaclips",
    contactEmail: "studio.kathaclips@gmail.com",
    copyright: "© " + new Date().getFullYear() + " Katha Clips. All rights reserved.",
  };

  const ABOUT_PILLARS = [
    {
      index: "01",
      label: "Creative direction",
      note: "Visual tone, pacing, and narrative structure defined before a single frame renders.",
    },
    {
      index: "02",
      label: "Motion design",
      note: "Kinetic typography, rhythmic transitions, and disciplined spatial composition.",
    },
    {
      index: "03",
      label: "Cinematic product visuals",
      note: "Lighting, texture, and camera choreography that give objects presence and weight.",
    },
    {
      index: "04",
      label: "AI-assisted production",
      note: "Next-generation generative workflows guided by human taste, restraint, and editorial craft.",
    },
    {
      index: "05",
      label: "Brand-focused storytelling",
      note: "Every cut serves the identity and intention of the brand—never decoration for its own sake.",
    },
  ];

  const STUDIO_SERVICES = [
    {
      number: "01",
      title: "Brand Promotional Videos",
      category: "Narrative & Identity",
      description:
        "Flagship films crafted to articulate who a brand is, what it stands for, and why it deserves attention—built on mood, pacing, and clear narrative arc.",
      deliverables: "Concept treatment · Script & pacing · Master 16:9 & cutdowns",
    },
    {
      number: "02",
      title: "Product Advertisement Videos",
      category: "Commercial Focus",
      description:
        "Focused, tactile product films that highlight form, detail, and utility through deliberate lighting, controlled motion, and sharp editorial framing.",
      deliverables: "Product reveal · Detail sequences · Launch-ready masters",
    },
    {
      number: "03",
      title: "Motion Graphics & Animation",
      category: "Kinetic Systems",
      description:
        "Bespoke typographic motion, visual systems, and graphic sequences that clarify complex ideas and bring visual identity systems into fluid movement.",
      deliverables: "Title design · Kinetic typography · Brand motion elements",
    },
    {
      number: "04",
      title: "Website-to-Video Storytelling",
      category: "Digital Translation",
      description:
        "Transforming digital products, landing pages, and brand platforms into coherent, cinematic launch films and walkthrough narratives.",
      deliverables: "UI choreography · Storyboarded flow · Product launch film",
    },
    {
      number: "05",
      title: "Cinematic Visual Content",
      category: "Editorial & Campaign",
      description:
        "Atmospheric visual essays, brand teasers, and lookbook motion pieces designed for campaigns where tone and aesthetic distinction lead.",
      deliverables: "Campaign vignettes · Visual mood films · Sound-aligned edits",
    },
    {
      number: "06",
      title: "Social Media Advertisements",
      category: "Vertical & Paid",
      description:
        "High-retention vertical edits and performance-minded creative hooks engineered for Instagram Reels, Shorts, and paid social without sacrificing craft.",
      deliverables: "9:16 native edits · Hook variations · Captioned deliverables",
    },
  ];

  const STUDIO_PROJECTS = [
    {
      id: "books-wagon",
      slotLabel: "01 · Featured Film",
      title: "BooksWagon — Storefront in Motion",
      brand: "BooksWagon",
      category: "Website-to-Video Storytelling",
      aspect: "9:16 Vertical",
      duration: "00:39",
      videoSrc: "videos/books-wagon.mp4",
      posterSrc: "videos/posters/books-wagon.jpg",
      summary:
        "A 39-second vertical promotional film translating the BooksWagon online bookstore into a warm, editorial browsing experience with structured UI choreography and brand reveals.",
      treatment:
        "Clean archival cream backdrop, framed browser presentation, smooth scroll pacing, and crisp promotional callouts.",
      featured: true,
    },
    {
      id: "cisco-ethical-hacking",
      slotLabel: "02 · Motion Film",
      title: "Cisco Networking Academy — Ethical Hacker",
      brand: "Cisco Networking Academy",
      category: "Motion Graphics & Social Media Advertisement",
      aspect: "9:16 Vertical",
      duration: "00:28",
      videoSrc: "videos/cisco-ethical-hacking.mp4",
      posterSrc: "videos/posters/cisco-ethical-hacking.jpg",
      summary:
        "A 28-second vertical motion graphics campaign piece highlighting the Cisco Ethical Hacker program through kinetic typography, atmospheric cyan lighting, and modular UI cards.",
      treatment:
        "Deep teal-slate atmosphere, bold kinetic hook typography, elevated glass-card callouts, and rhythmic editorial transitions.",
    },
    {
      id: "sauvage-dior",
      slotLabel: "03 · Product Film",
      title: "Sauvage Parfum — Spec Commercial Study",
      brand: "Dior Sauvage",
      category: "Product Advertisement Video",
      aspect: "9:16 Vertical",
      duration: "00:15",
      videoSrc: "videos/savage-duor.mp4",
      posterSrc: "videos/posters/savage-duor.jpg",
      summary:
        "A 15-second vertical product visual study pairing macro citrus textures on dark volcanic stone with dramatic silhouette lighting and a clean bottle reveal.",
      treatment:
        "Low-key studio chiaroscuro, tactile water-droplet macro framing, warm amber rim highlights, and atmospheric pacing.",
    },
  ];

  const DISCOVERY_QUESTIONS = [
    {
      id: "need",
      stepNumber: 1,
      prompt: "What do you need?",
      helper: "Select one or more formats you are looking to create.",
      multiSelect: true,
      options: [
        { id: "brand-promo", label: "Brand promotional video" },
        { id: "product-ad", label: "Product advertisement" },
        { id: "social-video", label: "Social media video" },
        { id: "motion-graphics", label: "Motion graphics / animation" },
        { id: "website-promo", label: "Website promotional video" },
        { id: "something-else", label: "Something else" },
      ],
    },
    {
      id: "subject",
      stepNumber: 2,
      prompt: "What is your project about?",
      helper: "Choose the focus that best describes what we are bringing to life.",
      multiSelect: false,
      options: [
        { id: "business-brand", label: "My business / brand" },
        { id: "product", label: "A product" },
        { id: "personal-brand", label: "A personal brand" },
        { id: "upcoming-launch", label: "An upcoming launch" },
        { id: "other", label: "Other" },
      ],
    },
    {
      id: "scope",
      stepNumber: 3,
      prompt: "What is your expected project scope?",
      helper: "This helps us understand the scale and rhythm of production.",
      multiSelect: false,
      options: [
        { id: "one-video", label: "One promotional video" },
        { id: "multiple-videos", label: "Multiple videos" },
        { id: "ongoing", label: "Ongoing content collaboration" },
        { id: "not-sure-scope", label: "Not sure yet — need guidance" },
      ],
    },
    {
      id: "budget",
      stepNumber: 4,
      prompt: "What is your estimated budget for this project?",
      helper: "Select a range so we can recommend the right production approach.",
      multiSelect: false,
      options: [
        { id: "under-5000", label: "Under NPR 5,000" },
        { id: "5000-10000", label: "NPR 5,000–10,000" },
        { id: "not-sure-budget", label: "Not sure yet — suggest a suitable package" },
      ],
    },
  ];

  const SERVICE_TO_OPTION_MAP = {
    "Brand Promotional Videos": "Brand promotional video",
    "Product Advertisement Videos": "Product advertisement",
    "Motion Graphics & Animation": "Motion graphics / animation",
    "Website-to-Video Storytelling": "Website promotional video",
    "Cinematic Visual Content": "Brand promotional video",
    "Social Media Advertisements": "Social media video",
  };

  function formatInquiryPlainText(payload) {
    const fromLine = payload.email
      ? "From: " + payload.name + " (" + payload.email + ")"
      : "From: " + payload.name;
    return [
      "New Project Inquiry — " + SITE_CONFIG.brandName,
      "",
      fromLine,
      "",
      "1. What do you need?",
      "   " + (payload.answers.need.join(", ") || "Not specified"),
      "",
      "2. What is your project about?",
      "   " + (payload.answers.subject || "Not specified"),
      "",
      "3. Expected project scope:",
      "   " + (payload.answers.scope || "Not specified"),
      "",
      "4. Estimated budget:",
      "   " + (payload.answers.budget || "Not specified"),
      "",
      "Additional Project Details:",
      (payload.details || "").trim() || "None provided.",
    ].join("\n");
  }

  function buildMailtoHref(payload) {
    const subject = encodeURIComponent(
      "Project Inquiry from " + payload.name + " — " + SITE_CONFIG.brandName,
    );
    const body = encodeURIComponent(formatInquiryPlainText(payload));
    return "mailto:" + SITE_CONFIG.contactEmail + "?subject=" + subject + "&body=" + body;
  }

  function buildGmailComposeUrl(payload) {
    const to = encodeURIComponent(SITE_CONFIG.contactEmail);
    const subject = encodeURIComponent(
      "Project Inquiry from " + payload.name + " — " + SITE_CONFIG.brandName,
    );
    const body = encodeURIComponent(formatInquiryPlainText(payload));
    return (
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      to +
      "&su=" +
      subject +
      "&body=" +
      body
    );
  }

  const ICONS = {
    menu: '<svg class="kc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg class="kc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    sun: '<svg class="kc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="kc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    arrowUpRight: function (cls) {
      return '<svg class="kc-icon' + (cls ? " " + cls : "") + '" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
    },
    arrowLeft: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowRight: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    play: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left:2px"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    volume2: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    check: function (size, strokeWidth, cls) {
      return '<svg class="kc-icon' + (cls ? " " + cls : "") + '" width="' + (size || 14) + '" height="' + (size || 14) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (strokeWidth || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    },
    copy: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    mail: function (size) {
      return '<svg class="kc-icon" width="' + (size || 14) + '" height="' + (size || 14) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
    },
    rotateCcw: '<svg class="kc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
  };

  window.KC = {
    SITE_CONFIG: SITE_CONFIG,
    ABOUT_PILLARS: ABOUT_PILLARS,
    STUDIO_SERVICES: STUDIO_SERVICES,
    STUDIO_PROJECTS: STUDIO_PROJECTS,
    DISCOVERY_QUESTIONS: DISCOVERY_QUESTIONS,
    SERVICE_TO_OPTION_MAP: SERVICE_TO_OPTION_MAP,
    formatInquiryPlainText: formatInquiryPlainText,
    buildMailtoHref: buildMailtoHref,
    buildGmailComposeUrl: buildGmailComposeUrl,
    ICONS: ICONS,
  };
})();

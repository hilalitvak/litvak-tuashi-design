import type { Dictionary } from "./he";

// The English site (/en). Same keys as he.ts. Wording decisions that still
// need the studio's sign-off are listed in the PR description.

const STUDIO = "Litvak-Tuashi Interior Design";

export const en: Dictionary = {
  studioName: STUDIO,
  meta: {
    description:
      "An interior design and architecture studio combining meticulous engineering-led planning with innovation and creativity. We design apartments, private homes, penthouses, offices and commercial spaces.",
    ogLocale: "en_US",
  },

  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/process", label: "Our Process" },
    { href: "/contact", label: "Contact" },
  ],

  header: {
    homeAria: `${STUDIO} — home page`,
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLabel: "עברית",
    switchAria: "מעבר לעברית",
  },

  footer: {
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    whatsapp: "WhatsApp Sigal",
    instagram: "Instagram",
  },

  categoryLabels: {
    Residential: "Residential",
    Commercial: "Commercial",
    Render: "In progress",
  },

  card: {
    view: "View project →",
    viewInProgress: "View →",
  },

  people: {
    sigal: "Sigal",
    ben: "Ben",
  },

  whatsappWith: (name: string) => `WhatsApp ${name}`,
  instagramOf: (name: string) => `${name} on Instagram`,

  home: {
    bannerAlt:
      "A modern house in light stone with a glass facade and sheer curtains, and a stone path through greenery to the entrance",
    title: "Turning spaces into extraordinary experiences",
    studioLine: "Litvak-Tuashi | Interior Design",
    ctaProjects: "View our projects",
    ctaDesigners: "Meet the designers",
    ctaContact: "Contact us",
    projectsTitle: "Our projects",
    projectsBody:
      "Carefully designed spaces across Israel. Select a project to see the full gallery.",
    allProjects: "All projects",
    designersTitle: "Meet the designers",
    readMore: "More about us",
    finalTitle: "Ready to create your story?",
    finalBody:
      "Let's work together to turn your space into something extraordinary.",
    finalCta: "Talk to us",
    howItWorks: "How does it work? →",
  },

  about: {
    metaTitle: "About",
    metaDescription:
      "An interior design and architecture studio founded in 2012 by Sigal Litvak and Ben Tuashi.",
    bannerTitle: "Meet the designers",
    tagline: "Engineering precision. Innovative thinking.",
    intro: `${STUDIO} was founded in 2012 by Sigal Litvak and Ben Tuashi: two designers with different but complementary styles, and a shared vision of creating spaces that express individuality, harmony and true functionality. The studio is based in Holon, Israel.`,
    publicationsLink: "See below: in the press",
    publicationsTitle: "In the press",
    publicationsNote: "The articles were published in Hebrew.",
    cta: "Talk to us",
  },

  founders: [
    {
      name: "Sigal Litvak",
      role: "Partner and Lead Designer",
      bio: "A Technion graduate in interior design and in industrial engineering and management. She comes from the world of precise planning and complex project management, with a deep understanding of construction, which lets her turn complex ideas into plans that truly work.",
    },
    {
      name: "Ben Tuashi",
      role: "Partner and Head of Design Innovation",
      bio: "A self-taught designer and artist with a passion for aesthetics, color and material. He brings a warm, informal approach to the work, and an international background that drives the studio's creative direction.",
    },
  ],

  values: [
    {
      title: "Client-centered thinking",
      body: "We listen closely to understand each client's needs and way of life, and create a design that truly reflects who they are.",
    },
    {
      title: "Integrity and transparency",
      body: "Honest communication at every stage, from the quote to the schedule. Trust is the foundation of our work.",
    },
    {
      title: "A personal connection to space",
      body: "The spaces we create are more than beautiful design. They express character, a way of life and a sense of belonging.",
    },
  ],

  publications: [
    {
      title: "Double Space in a Modern Industrial Style",
      outlet: "Binyan VeDiur Magazine",
      credit: "Text: Tali Ben Avi · Photography: Zeev Beitz",
    },
    {
      title: "The Move to the City",
      outlet: "Design Magazine",
      credit: "Photography: Erez Haim",
    },
    {
      title: "A Whole Different Standard",
      outlet: "Article by Dvora Koren-Weizman",
      credit: "",
    },
    {
      title: "Designing the Home with Mindfulness",
      outlet: "Binyan VeDiur website",
      credit: "Photography: Nadav Peket",
    },
    {
      title: "How to Achieve a Clean, Polished Look",
      outlet: "Binyan VeDiur website",
      credit: "",
    },
  ],

  publicationViewer: {
    articlePrefix: "Article",
    articleFallback: "Article",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    close: "Close",
  },

  process: {
    metaTitle: "Our Process",
    metaDescription: `Six milestones from vision to finished space: how we work at ${STUDIO}.`,
    bannerTitle: "Our process",
    bannerSubtitle: "Six milestones to your perfect space",
    eyebrow: "From vision to reality",
    title: "How it works",
    body: "Our approach ensures every project is delivered with precision and elegance",
    finalTitle: "Ready to start your journey?",
    finalBody:
      "Let's schedule a consultation to discuss your project and see how we can bring your vision to life.",
    cta: "Book a consultation",
  },

  processSteps: [
    {
      title: "Getting to know you",
      body: "We start by getting to know you. Really. Who you are, how you live, and what makes you feel at home. This stage includes measurements, an analysis of the existing space, and defining the project's goals and budget.",
    },
    {
      title: "Concept and schematic design",
      body: "We translate feelings and preferences into design directions, inspiration and materials. This is where the project's unique language is born.",
    },
    {
      title: "Refinement and detailed design",
      body: "Here the concept takes precise shape: all the technical drawings, elevations and specifications needed to build it.",
    },
    {
      title: "Materials with meaning",
      body: "Together we choose the finishes. Not only what looks good, but what feels right, what moves you, and what lasts.",
    },
    {
      title: "Site supervision",
      body: "We accompany construction in coordination with the contractor, with regular site visits, to make sure the design is carried out precisely.",
    },
    {
      title: "Styling and furnishing",
      body: "Once the work is complete, we take care of dressing the home: furniture, accessories and art, giving the space its finishing touch.",
    },
  ],

  projects: {
    metaTitle: "Projects",
    metaDescription: `The portfolio of ${STUDIO}: carefully designed spaces across Israel.`,
    bannerTitle: "Our projects",
    bannerSubtitle: "Explore our portfolio of carefully designed spaces",
    builtTitle: "Projects",
    builtBody:
      "Projects we designed and delivered for our clients. The images are photographs of the spaces as built.",
    inProgressTitle: "Projects in progress",
    inProgressBody:
      "Projects currently in the planning and design stages at the studio. The images show the design, before construction.",
    badge: "In progress",
    finalTitle: "Ready to create your story?",
    finalBody:
      "Let's work together to turn your space into something extraordinary",
    cta: "Start your project",
  },

  project: {
    backAll: "← Back to all projects",
    backInProgress: "← Back to projects in progress",
    inProgressNote:
      "This project is in the planning and design stages. The images show the design, before construction.",
    imageAlt: (title: string, n: number) => `${title}, image ${n}`,
    metaFallback: (title: string, location: string | null) =>
      `${title}${location ? `, ${location}` : ""}. From the portfolio of ${STUDIO}.`,
    finalTitle: "Like what you see?",
    finalBody:
      "We'd love to hear about your project and find the right solution for it.",
    contact: "Contact us",
    moreProjects: "More projects",
    allProjects: "All projects",
  },

  contactPage: {
    metaTitle: "Contact",
    metaDescription: `Get in touch to discuss your project or book a consultation with ${STUDIO}.`,
    title: "Talk to us",
    body: "The fastest way to reach us. Choose who you'd like to contact and we'll get back to you soon.",
    address: "Holon, Israel",
  },

  legal: {
    updated: "Last updated:",
  },
};

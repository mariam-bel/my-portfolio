import type { Metadata } from "next";

export type Lang = "es" | "en";

const es = {
  meta: {
    title: "Meriem El Boutrouki · Desarrolladora Full Stack",
    description: "Portfolio de Meriem El Boutrouki: Angular, Django, Python y datos abiertos de vuelos.",
  },
  nav: { label: "Principal", projects: "Proyectos", about: "Sobre mí", experience: "Experiencia", contact: "Contacto" },
  languageSwitch: "Idioma",
  hero: {
    intro: "Desarrolladora full stack. Hago aplicaciones que conectan datos con personas, con Angular, Django y Python.",
    viewProjects: "Ver proyectos",
    downloadCv: "Descargar CV",
    cvUrl: "/cv/CV_Meriem_El_Boutrouki.pdf",
  },
  board: {
    title: "Salidas desde Madrid",
    rows: [
      { code: "HS-01", dest: "HERASCIENTIFIC", info: "Web corporativa, CRM y automatización · Angular, Django", status: "EN PLANTILLA" },
      { code: "ED-02", dest: "EPSUM", info: "Desarrollo de Aplicaciones Multiplataforma · 2024–2026", status: "TITULADA" },
      { code: "FT-03", dest: "VUELOS", info: "Seguimiento con datos abiertos · Python", status: "PROYECTO" },
      { code: "MD-04", dest: "MADRID", info: "Ofertas como desarrolladora full stack", status: "ABIERTA", color: "#6ee7b7" },
    ],
  },
  projects: {
    title: "Proyectos",
    hint: "Mueve el cursor sobre cada tarjeta para explorar los detalles.",
    filter: "Filtrar por tecnología",
    all: "Todos",
    personal: "Proyecto personal",
    view: "Ver proyecto",
    repo: "Repositorio",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy titulada en Desarrollo de Aplicaciones Multiplataforma (DAM) por EPSUM y trabajo en Herascientific, donde empecé con las prácticas y me quedé: rediseñé la web corporativa, automaticé tareas y desarrollé módulos del CRM interno.",
      "Me interesa el sector aeronáutico, así que mi proyecto personal usa datos abiertos de vuelos.",
    ],
    facts: [
      ["Ubicación", "Madrid, España"],
      ["Formación", "DAM, EPSUM (2024–2026)"],
      ["Idiomas", "Español y árabe nativos, inglés avanzado, francés básico"],
      ["Stack", "Angular, Django, Python, Flask, WooCommerce"],
    ],
  },
  experience: {
    title: "Experiencia",
    role: "Desarrolladora · prácticas y después en plantilla",
    items: [
      "Rediseño de la web corporativa",
      "Desarrollo del CRM interno (Angular y Django)",
      "Más de 600 tests automatizados y CI con GitHub Actions",
      "Automatización de tareas internas",
    ],
  },
  contact: {
    title: "Hablemos",
    text: "Estoy abierta a ofertas como desarrolladora full stack. Escríbeme o conecta conmigo en LinkedIn.",
    email: "Escribirme",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Meriem El Boutrouki · Full Stack Developer",
    description: "Meriem El Boutrouki's portfolio: Angular, Django, Python and open flight data.",
  },
  nav: { label: "Main", projects: "Projects", about: "About", experience: "Experience", contact: "Contact" },
  languageSwitch: "Language",
  hero: {
    intro: "Full stack developer. I build applications that connect data with people, using Angular, Django and Python.",
    viewProjects: "View projects",
    downloadCv: "Download CV",
    cvUrl: "/cv/CV_Meriem_El_Boutrouki_EN.pdf",
  },
  board: {
    title: "Departures from Madrid",
    rows: [
      { code: "HS-01", dest: "HERASCIENTIFIC", info: "Corporate website, CRM and automation · Angular, Django", status: "ON STAFF" },
      { code: "ED-02", dest: "EPSUM", info: "Multiplatform Application Development · 2024–2026", status: "GRADUATED" },
      { code: "FT-03", dest: "FLIGHTS", info: "Tracking with open data · Python", status: "PROJECT" },
      { code: "MD-04", dest: "MADRID", info: "Full stack developer roles", status: "OPEN", color: "#6ee7b7" },
    ],
  },
  projects: {
    title: "Projects",
    hint: "Move the cursor over each card to explore the details.",
    filter: "Filter by technology",
    all: "All",
    personal: "Personal project",
    view: "View project",
    repo: "Repository",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I hold a higher vocational degree in Multiplatform Application Development from EPSUM and I work at Herascientific, where I started as an intern and stayed on: I redesigned the corporate website, automated tasks and developed modules for the internal CRM.",
      "I'm interested in the aviation industry, so my personal project uses open flight data.",
    ],
    facts: [
      ["Location", "Madrid, Spain"],
      ["Education", "Higher vocational degree (DAM), EPSUM (2024–2026)"],
      ["Languages", "Native Spanish and Arabic, advanced English, basic French"],
      ["Stack", "Angular, Django, Python, Flask, WooCommerce"],
    ],
  },
  experience: {
    title: "Experience",
    role: "Developer · internship, then hired",
    items: [
      "Corporate website redesign",
      "Internal CRM development (Angular and Django)",
      "600+ automated tests and CI with GitHub Actions",
      "Internal task automation",
    ],
  },
  contact: {
    title: "Let's talk",
    text: "I'm open to full stack developer roles. Email me or connect with me on LinkedIn.",
    email: "Email me",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { es, en };

export function getMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL("https://my-portfolio-pied-seven-41.vercel.app"),
    ...dictionaries[lang].meta,
    alternates: {
      canonical: lang === "es" ? "/" : "/en",
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
  };
}

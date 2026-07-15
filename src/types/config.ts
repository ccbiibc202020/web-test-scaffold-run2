// ── Schema completo de ClientConfig ──
// Basado en DemoContent de src/data/demoContent.ts, extendido con campos standalone.
// Ver sección 1.3 de plans/2026-07-04_arquitectura-sistema-scaffold.md

export interface ClientConfig {
  // ── Metadatos del proyecto (no se renderizan en la web) ──
  meta: {
    sector: string; // 'psicologo2' | 'psicologo' | 'fisioterapeuta' | ...
    estilo?: string; // 'calido' | 'editorial' (solo psicologo2)
    plan: string; // 'base' | 'pro' (del wizard)
    createdAt: string; // ISO date
    version: string; // versión del schema, ej. '1.0.0'
  };

  // ── Identidad del negocio ──
  businessName: string;
  ownerName: string;
  ownerRole: string;
  tagline: string; // H1 del hero
  heroSub: string; // subtítulo del hero
  heroBadge: string; // badge sobre el H1
  ctaPrimary: string; // texto del botón CTA principal
  ctaSecondary: string; // texto del botón CTA secundario

  // ── Servicios ──
  servicesIntro: string;
  services: {
    title: string;
    desc: string;
    price?: string;
  }[];

  // ── Sobre / About ──
  highlights: string[]; // bullets bajo el hero
  about: string; // párrafo principal
  aboutPoints: string[]; // bullets de la sección "sobre"

  // ── Prueba social ──
  testimonials: {
    text: string;
    author: string;
    meta: string;
  }[];
  stats: {
    value: string;
    label: string;
  }[];

  // ── FAQ ──
  faq: {
    q: string;
    a: string;
  }[];

  // ── Blog (placeholder — el contenido real va en Content Collections) ──
  posts: {
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
    image: string;
  }[];

  // ── Contacto ──
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: {
    day: string;
    time: string;
  }[];

  // ── Visual ──
  defaultPalette: string; // ID de paleta, ej. 'psi2-sage'
  heroImage: string; // URL o path local
  galleryImages: string[]; // 4 imágenes para la galería "sobre"

  // ── SEO y standalone ──
  site: {
    domain: string; // 'https://cliente.com' (sin trailing slash)
    lang: string; // 'es' (default)
    title: string; // meta title (default: tagline + businessName)
    description: string; // meta description (default: heroSub truncado)
    ogImage: string; // path o URL de la imagen OG
    favicon: string; // path al favicon del cliente
  };

  // ── Legal ──
  legal: {
    company: string; // razón social o nombre comercial
    cif: string; // CIF/NIF
    address: string; // dirección fiscal completa
    email: string; // email de contacto legal
    domain: string; // dominio para textos legales
    responsible: string; // responsable del tratamiento de datos
  };

  // ── Opcionales por sector ──
  credentialBadge?: string; // ej. 'Psicóloga · TCC y ACT'
  professionals?: string[]; // fisio, farmacia, odontología
  healthPlans?: {
    // veterinario
    title: string;
    items: string[];
  }[];
  planPillars?: {
    // veterinario
    title: string;
    desc: string;
  }[];
  plansIntro?: string; // veterinario

  // ── Secciones activas (del wizard) ──
  sections: {
    hero: boolean;
    stats: boolean;
    process: boolean;
    services: boolean;
    about: boolean;
    testimonials: boolean;
    blog: boolean;
    faq: boolean;
    hours: boolean;
    contact: boolean;
  };
}

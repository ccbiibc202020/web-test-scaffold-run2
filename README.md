# 🌐 Web profesional · Boomer Estudio Web

Proyecto Astro standalone generado por **Boomer Estudio Web**.
Web profesional optimizada para SEO, rendimiento y conversión.

## 🚀 Desarrollo local

```bash
pnpm install
pnpm dev
```

La web estará disponible en `http://localhost:4321`.

## 📦 Build

```bash
pnpm build
```

El output estático se genera en `dist/`. Puedes previsualizarlo con:

```bash
pnpm preview
```

## 🗂️ Estructura

```
src/
├── components/        # Componentes de la web (DemoSite + sectores)
├── content/
│   ├── config.ts      # Schema de Content Collections
│   ├── blog/          # Posts del blog (Markdown)
│   └── legal/         # Páginas legales (Markdown)
├── data/
│   ├── config.json    # Configuración del sitio (editable por Boomer)
│   ├── palettes.ts    # Paletas de colores disponibles
│   └── sectors.ts     # Catálogo de sectores
├── layouts/
│   └── TemplateLayout.astro  # Layout base con meta tags y SEO
├── lib/
│   ├── config.ts      # Loader tipado de config.json
│   └── utils.ts       # Utilidades (cn, formatCurrency, slugify)
├── pages/
│   ├── index.astro    # Home (renderiza el componente del sector)
│   ├── 404.astro      # Página no encontrada
│   ├── blog/          # Blog (listado + post individual)
│   ├── legal/         # Páginas legales (aviso, privacidad, cookies)
│   └── rss.xml.ts     # Feed RSS del blog
├── styles/
│   └── global.css     # Estilos globales y clases utilitarias
└── types/
    └── config.ts      # Interfaz ClientConfig
```

## ✏️ Editar contenido

### Contenido de la home

Edita `src/data/config.json`. Contiene todos los textos, servicios, testimonios, FAQ, datos de contacto y configuración visual.

### Blog

Los posts del blog están en `src/content/blog/`. Cada post es un archivo `.md` con frontmatter:

```yaml
---
title: "Título del post"
excerpt: "Resumen breve"
category: "Categoría"
date: 2026-07-04
readTime: "5 min"
image: "https://..."
draft: false
---
```

### Panel de administración (Decap CMS)

Accede a `/admin` para gestionar el blog y las páginas legales desde un panel visual.

**Cómo acceder:**
1. Ve a `https://tudominio.com/admin`
2. Haz clic en "Login with GitHub"
3. Autoriza la aplicación para editar el repositorio
4. Ya puedes crear y editar posts del blog y páginas legales

**Lo que puedes editar desde el panel:**
- **Blog**: crear, editar y eliminar posts
- **Páginas legales**: editar aviso legal, política de privacidad y política de cookies

**Lo que NO puedes editar desde el panel:**
- La home (textos, servicios, testimonios, FAQ) — contacta con Boomer para cambios
- Colores, tipografía o diseño
- Datos de contacto o configuración del sitio

Cada cambio que hagas en el panel genera un commit en GitHub y se publica automáticamente en la web.

## 🌐 Deploy en Cloudflare Pages

Este sitio está configurado para desplegar en **Cloudflare Pages**.

### Conexión automática (recomendada)

1. Ve a [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages**
2. Haz clic en **Create** > **Pages** > **Connect to Git**
3. Selecciona tu cuenta de GitHub y el repositorio de la web
4. Configura:
   - **Production branch**: `main`
   - **Build command**: `pnpm build`
   - **Output directory**: `dist`
5. Haz clic en **Save and Deploy**

El deploy se activa automáticamente con cada push a la rama `main`.

### Variables de entorno

No se necesitan variables de entorno. El sitio es completamente estático.

### Dominio personalizado

1. En Cloudflare Pages, ve a tu proyecto > **Custom domains**
2. Añade tu dominio (ej. `tudominio.com`)
3. Sigue las instrucciones para configurar los registros DNS

## 🔧 Mantenimiento

### Actualizar dependencias

```bash
pnpm update
```

### Revisar tipos

```bash
pnpm check
```

## 📄 Licencia

Web generada por Boomer Estudio Web. Todos los derechos reservados.

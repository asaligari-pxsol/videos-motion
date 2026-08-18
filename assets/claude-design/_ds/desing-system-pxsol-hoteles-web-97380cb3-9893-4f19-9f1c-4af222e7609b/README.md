# Pxsol Design System

> The design language and component vocabulary for **Pxsol** — the all-in-one operating system for hotels and hospitality businesses, based in Argentina and serving 1,500+ hotels across LATAM.

This system encodes the brand and product surfaces that make up the Pxsol ecosystem: marketing pages for each product, the PMS/back-office app, and a shared component library.

---

## Source material

This system was built from one primary source — the **`PRODUCTOS.fig`** Figma file (mounted as a virtual filesystem; 18 pages, 531 frames, ~48k nodes). The most relevant pages are:

| Figma page | What's in it |
|---|---|
| `COVER` | Title cover frame (Pxsol monogram + 2025 Productos) |
| `PORTADAS-PARA-PPT-ECOSISTEMA` | Deck slide covers, one per product |
| `PRODUCTOS-WEB-2026` | **Canonical** — newest marketing pages (Hero, CRM, Channel, Motor, PMS, POS, Ads, B2B, GDS, GRO, ERP, Página Web, Huésped, Pxstudio) |
| `PMS` / `MOTOR-DE-RESERVAS` / `CHANNEL-MANAGER` / `POS` / `CRM` / `ERP-CONTROL-DE-COSTOS` / `GRO` / `GDS` / `PXSOL-B2B` / `PXSOL-ADS` / `PAGINA-WEB` / `HUESPED` / `pxstudio` | Per-product Behance decks + product UI mockups (PMS app, iPhone screens, etc.) |
| `BEHANCES-LISTOS` | Approved deck slides used for previous Behance launches |

The user also referenced a GitHub repo — `<usuario>/desing_system_web` — but **GitHub was not connected at build time**, so its contents have not been pulled in. To pull design tokens directly from that repo: open the Import menu in the chat composer, click "Connect GitHub", then ask me to cross-reference it against this design system.

---

## The product ecosystem

Pxsol is not one product — it's an **ecosystem of 13+ modules** that hotels turn on as they grow. Every marketing page positions the same module the same way: a product-color pill ("+ Plataforma de X"), a Work Sans display headline, two paragraphs of body, a "Probar ahora" CTA, then a screenshot of the actual app on a half-disc backdrop in **that product's color** (`--prod-accent`).

| Module | Role |
|---|---|
| **PMS** | Property Management System — front-desk reservations, the core surface |
| **Motor de Reservas** | Direct booking engine for hotel websites (no commissions) |
| **Channel Manager** | Sync inventory across Booking/Expedia/Airbnb/100+ OTAs |
| **CRM** | Guest 360, segmentation, email marketing automation |
| **POS** | Point of sale for restaurants/bars inside the hotel |
| **ERP** | Cost control + back-office finance |
| **GRO** | Guest reputation & reviews manager |
| **GDS** | Global Distribution Systems connection |
| **Pxsol Ads** | Hotel ad campaigns (Google/Meta) |
| **Pxsol B2B** | Tour-operator portal (corporate rates) |
| **Página Web** | Hotel website builder ("Editor Web Modular") |
| **Huésped** | Guest-facing app & WhatsApp concierge |
| **Pxstudio** | Brand & creative studio service |

---

## Brand voice

**Audience:** independent hotel owners and revenue managers in Latin America (primarily Argentina, then Spanish-speaking LATAM). Marketing pages are in **Spanish, voseo** ("centralizá", "entendé", "automatizá") — never use "tú" forms.

**Tone:** confident, operator-to-operator. Talks about money saved, reservations gained, comissions eliminated. Promises concrete outcomes ("incrementa tus reservas directas hasta en un 20%", "más de 1500 hoteles"). Never cute, never jokey — but warm, with sentences that often open with a verb in the imperative voseo.

**Casing:** Sentence case for everything. Headlines often run two lines with a colon break (`CRM & Email Marketing para Hoteles: / Interacción Inteligente con Huéspedes`). Product names are lower-case except `Pxsol` itself (capital P), or set in full caps (`PXSOL`) in the footer copyright line only.

**You vs Tú:** always vos/tu hotel/tus huéspedes. Never usted, never tú.

**Emoji:** never used in copy. Iconography is always Lucide-style line icons.

**Sample voice (from CRM page):**
> "Deja de tratar a tus huéspedes como números de reserva. Con Pxsol CRM, transforma los datos en relaciones significativas y duraderas."

> "¿Estás listo para recuperar el control de tus ingresos? ¡Elige Pxsol hoy mismo!"

> "Convierte cada visita a tu sitio en una reserva confirmada."

---

## CONTENT FUNDAMENTALS

| Aspect | Pxsol house style |
|---|---|
| **Language** | Spanish, Argentine voseo |
| **POV** | Second person ("tu hotel", "tus huéspedes") — the system talks *to* the operator |
| **Sentence length** | Mostly 12–22 words. Body paragraphs run 3–5 sentences. |
| **Headline format** | `<Product> <descriptor>:` then a benefit subline. Tight letter-spacing (−2 to −4%). |
| **Sectionheader format** | `¿Qué es...?`, `¿Por qué usar...?`, `¿Cómo funciona...?`, `Funcionalidades clave`, `Preguntas frecuentes` |
| **CTA copy** | `Probar ahora`, `Iniciar sesión`, `Cotizar`, `Probar Pxsol gratis`, `¡Solicitá tu demo de Pxsol hoy mismo!`, `Agenda una demostración` |
| **Numbers** | Always digits with `+` prefix when bragging: `+1500 hoteles`, `hasta 20%`. Punctuation in es-LA style. |
| **Stat-style stats** | Avoided — Pxsol prefers concrete benefit copy over stat cards |
| **Punctuation** | Spanish opening marks (`¿`, `¡`) used consistently. Em dashes used. Colons used to split heading + sub-heading. |
| **Emoji** | Never. |
| **Capitalisation of products** | `Pxsol CRM`, `Pxsol Channel Manager`, `Motor de Reservas` — title case for the noun-phrase product names |
| **Tone words** | `inteligente`, `personalizado`, `automatizado`, `centralizado`, `integrado`, `directo` — the words that show up over and over |

---

## VISUAL FOUNDATIONS

### Personality at a glance
Clean, paper-white, slightly architectural. Big Work Sans display type with negative tracking does the heavy lifting; black-pill CTAs and the bold red X are the only loud elements. Pxsol intentionally avoids tech-bro gradients, glassmorphism panels, and cool blue/violet palettes — instead it cribs from editorial / agency design: lots of white, big confident type, photo + product-screenshot side-by-side. On a **product page**, one decorative accent shape (a half-disc) carries **that product's color** — never a fixed brand yellow.

### Color
- **Primary brand red `#D20A11`** — *only* for the X in the logo, primary login/login-banner CTAs, status circles, "Cancelada" pills, error states. Use sparingly — red is a focal accent, not a fill.
- **Ink `#000017`** — the canonical "almost-black". Pxsol uses this as the primary text colour AND as the default button background colour (`Probar ahora`).
- **Yellow `#F1C200` is NOT a brand color.** It is three separate things: (a) **CRM's product color**, (b) the **semantic warning** hue, (c) a **minor decorative accent on dark backgrounds**. Never use it as a global brand accent, a default page decoration, or a half-moon on a non-CRM page.
- **Product colors** — each module owns ONE accent color, used **only on its own marketing page** (hero accent shape, eyebrow, icon chip, focal CTA), driven by `--prod-accent`. The blog, global nav, footer and generic pages stay ink / red / sky. See the **Product Palette** card and the per-product table below.
- **Neutral greys** — `#999999` is the most-used stroke colour by a wide margin (8,500+ uses), followed by `#D2D2D2`. Backgrounds layer white over `#F9F9F9` for subtle depth. **Web (2026)** adds lighter hairline strokes `#E4E4E7` / `#E2E2E8` / `#ECECF1`, a cool alt band `#F6F7FB`, and body copy in `#2B2B33`.
- **Semantic** — `#1F8A5B` for success/ok (web-canonical; older mockups used `#2ECC71`), `#D20A11` for danger, `#F1C200` for warning, `#2A6FDB` for info (bullets, avatars, accent icons).
- **Violet `#7C13CD`** — *decorative depth-glow only.* Pairs with info-blue behind high-impact navy sections. **Never** used for text, icons, or fills.

### Product colors (per module)
Sourced from the official **"Productos" palette board** in the brand `.fig`. Each module is now a **three-stop ramp** — **Oscuro** (dark), **Base** (the product color), **Claro** (light) — plus a derived 135° Oscuro→Base **gradient**. Tokens live in `colors_and_type.css`:

- `--prod-<x>-dark` · `--prod-<x>` (base) · `--prod-<x>-light` · `--prod-<x>-grad`

A product page points the generic hooks at its ramp: `--prod-accent` / `--prod-accent-dark` / `--prod-accent-light` / `--prod-accent-grad` (+ `--prod-accent-soft` translucent wash, `--prod-accent-contrast` text-on-base). Brand surfaces (blog, global nav, footer, generic pages) **never** use these — they stay ink / red / sky.

**Usage:** Base = hero half-disc, eyebrow, icon chip, focal CTA fill. Dark = text on light tints, CTA hover, gradient anchor. Light (Claro) = chip/wash surfaces, soft section bands. Grad = hero accent shapes & glows.

| Module | Oscuro | Base | Claro | Token prefix |
|---|---|---|---|---|
| Motor de Reservas | `#CB0101` | `#F64545` | `#F9DCDC` | `--prod-motor` |
| Channel Manager | `#A34100` | `#FF7316` | `#F7D0B6` | `--prod-channel` |
| PMS | `#327664` | `#67B09D` | `#D3DEDB` | `--prod-pms` |
| **CRM & Email Marketing** (el "amarillo") | `#7A6600` | `#EAC300` | `#F3E291` | `--prod-crm` |
| Publicidad en Google (Pxsol Ads) | `#0C73A6` | `#3CAEE7` | `#CBE4F1` | `--prod-ads` |
| Asistente Virtual IA 24/7 | `#08201A` | `#236C5A` | `#73B5A5` | `--prod-ia` |
| Página Web | `#5E882B` | `#95C160` | `#DFE6D6` | `--prod-web` |
| Huésped (app) | `#113D83` | `#2C6ED8` | `#B7C9E6` | `--prod-huesped` |
| Sistema de Distribución Global (GDS) | `#1D0C41` | `#492598` | `#9E88CD` | `--prod-gds` |
| POS Punto de Venta | `#6D183F` | `#C03676` | `#DBB3C6` | `--prod-pos` |
| ERP Control de Costos | `#2D1A1A` | `#6D4B4B` | `#B59B9B` | `--prod-erp` |
| ChatBot Hotelero / Widget web | `#622BA1` | `#9A6DCE` | `#EAE4F1` | `--prod-chatbot` |
| Agentes IA | `#5A6100` | `#C3D100` | `#E8F07A` | `--prod-agentes` |
| RMS · Revenue Management | `#470877` | `#8519D9` | `#C9A2E7` | `--prod-rms` |

**Legacy / sin rampa oficial todavía** (solo base — no inventar oscuro/claro): `--prod-gro` `#2C6ED8` (comparte el azul con Huésped; sin confirmar), `--prod-b2b` `#827F7F`, `--prod-plataforma` `#1F315F` *(confirmar nombre)*. ERP cambió de base `#522C2C` → **`#6D4B4B`** según el tablero oficial.

### Type
- **Display + headlines:** Work Sans (Medium 500 most often; Light 300 for sub-headings; SemiBold 600 for the biggest hero numerals). Tight tracking: `-0.020em` for H1/H2, `-0.040em` for the 32px "Estimado Huésped:" mini-typography on cards.
- **Body in marketing:** Work Sans Regular 16/24.
- **Product UI:** Inter — Regular for table rows, Medium/SemiBold for labels and headers.
- **Mono / utility:** Roboto shows up rarely (older mockups). Don't author with it.
- See `colors_and_type.css` for the full type scale.

### Layout
- **Frame:** 1440×* desktop default. Hero sections wrapped in a 1392×variable rounded card (radius 20), inset 24px from the page edge.
- **Hero anatomy:** menu bar (80px) → 140px top pad → text block (left ~433px) + body paragraph (right ~433px) separated by ~90px, sitting on top of a 18–20%-opacity **product-color** half-disc (`--prod-accent`) → product screenshot below, ~970px wide, soft drop-shadow, hovering inside its own rounded glass card.
- **Section radii:** outer rounded card 20, photo cards 40, product screenshots 16, buttons 50 (pill).
- **Grids:** 6-card feature grid (3×2), 4-card dark feature grid. Cards do NOT use coloured left borders. Cards have hairline borders or shadows, not both.
- **Generous whitespace.** Big multi-column 100+px gutters on the desktop hero.

### Backgrounds
- Mostly **paper-white**. Page bg `#FFFFFF`, alt sections `#F9F9F9` (warm) or `#F6F7FB` (cool, web).
- **Decorative half-discs** in 18–20%-opacity **product color** (`--prod-accent`) sit behind hero product screenshots on a product page — an oriented half-disc, never a full circle, never a gradient, never a fixed brand yellow.
- **Dark navy sections** (`#000017`) used for "Conocé a tus huéspedes mejor que nadie" mid-page banners and the footer. White type on `#000017`. **Web high-impact sections** use the navy *gradient* `radial-gradient(120% 130% at 80% -10%, #1C1F54, #07091F 48%, #000017)` instead of flat ink.
- **Depth glows (web, 2026):** behind high-impact navy sections, soft blurred blobs — info-blue `rgba(42,111,219,.45)` + violet `rgba(124,19,205,.32)`, `filter: blur(60–70px)`. This is the **one sanctioned use of glow** — see "Borders, shadows, elevation".
- **Translucent glass cards** — `linear-gradient(rgba(255,255,255,0.8) → rgba(255,255,255,0.3))` with `backdrop-filter: blur(10px)` — used to frame app screenshots inside the hero.
- **No** background patterns, no noise, no full-bleed photo heroes (photos are always inside rounded cards).
- **Gráficas / piezas sociales (webinars, posts, portadas)** — fondo paper con **dos washes suaves desde esquinas opuestas**: rosa `#FFAEAE` (`--wash-rosa`) arriba-izquierda + celeste `#CCE7FF` (`--wash-celeste`) abajo-derecha, al 60–70% y muy difusos, muriendo antes del centro. Un token: `--grad-wash-graficas`. **Sin luna** — nunca el redondel / círculo rojo detrás del contenido; el rojo queda solo en el pill de CTA y el isotipo. Reglas completas en [`GRAFICAS.md`](./GRAFICAS.md).

### Imagery
- **Real photography**, warm-natural: hotel receptionists, guests with smartphones, exterior shots of hotels (cool sunset palettes). Always shot in real hotels, never stock-style office lifestyle.
- **3D / generated** is used too: e-book mockups, isometric icon illustrations.
- **App screenshots** are always full-resolution PNGs on white, never tilted in iso/perspective.
- **Mockups** — Apple-style iPhone / MacBook frames sometimes used (Realme phones for the Huésped app to hint at LATAM audience).

### Borders, shadows, elevation
- Cards: 16-radius (14 for compact web cards), white fill, **soft outer shadow**. No combined border+shadow.
- **Shadows are tinted, never pure black.** Product/Figma surfaces use `rgba(34,34,34,…)`; **web (2026)** tints with ink `rgba(0,0,23,…)`: card `0 1px 2px /.05, 0 10px 30px /.07` · elevated `0 22px 50px /.18` · hero `0 30px 70px /.5`.
- Screenshot cards: same shadow, doubled with a subtle backdrop blur underlay.
- Photo cards: 40-radius, no border, soft shadow.
- Dividers: 1px hairline (`rgba(0,0,0,0.06)` on light; lighter strokes `#E4E4E7`/`#ECECF1` on web).
- **No inner shadows. No neumorphism.**
- **Glow:** disallowed *everywhere except* the sanctioned blue/violet depth-glows behind web high-impact navy sections (see Backgrounds). Never use glow as a generic drop-shadow, never tint a glow black.

### Buttons (interaction states)
| State | Treatment |
|---|---|
| Default (primary) | Black-ink pill, white Work Sans 500 text |
| Hover (primary) | Slight scale (1.02) + shadow `0 6px 18px rgba(0,0,0,.18)` |
| Active / press | `transform: scale(0.97)`, no colour change |
| Default (red CTA) | `#D20A11` fill, white text — used for Login & dark-section CTAs |
| Accent CTA | `--prod-accent` fill (the product's color), ink/white text per contrast — the per-product CTA inside dark sections (e.g. CRM yellow). Class `.pxs-btn--accent`. |
| Default (ghost) | Transparent fill, white-or-ink text depending on bg, no border |
| Secondary | `rgba(255,255,255,0.05)` glass fill on dark, otherwise ink-700 1px border |
| Disabled | 40% opacity, no shadow |

### Motion
The Figma file does not encode animations; the in-product app implies them. The system prescribes:
- **Easing:** `cubic-bezier(0.22, 0.61, 0.36, 1)` (gentle out-quart). 200–280ms.
- **Hover transitions:** opacity, transform, shadow only. No colour-fades, no fancy keyframes.
- **Page-section reveal:** subtle fade-up `translateY(8px → 0)` on scroll. No big parallax.
- **Loading:** Lucide `RefreshCcw` slow-spin.

### Iconography
Pxsol uses the **Lucide** icon family (the Figma file references icons literally named after Lucide components: `IconBuilding`, `IconCalendarDays`, `IconCheckCircle2`, `IconXCircle`, `IconArrowLeft`, `IconBell`, `IconSearch`, etc). 24×24, 1.5-stroke, line-style. Loaded from CDN in this system — see `ICONOGRAPHY.md`.

### Layout rules
- Top menu bar is **fixed** during scroll on marketing pages.
- Sidebar is **fixed** in the PMS app, with a vertical icon stack (8 tabs).
- Sticky footer on mobile screens (Huésped app).
- Inset 24px page-edge gutter on desktop; 16px on mobile.

### Transparency & blur
- Used for the glass frame around hero screenshots (`backdrop-filter: blur(10px)`).
- Used for header bars over photo heroes (`rgba(255,255,255,0.7) + blur(12px)`).
- **Not** used inside dense UI (tables, forms, sidebars) — those are solid.

### Corner radii at a glance
| Element | Radius |
|---|---|
| Buttons & pill tags | 50 (effectively `9999px`) |
| Icon chip on tag | 100% (circle) |
| Cards & inputs | 16 |
| App-screenshot frame | 16 |
| Hero outer container | 20 |
| Photo cards | 40 |
| Status circles | 50% |

---

---

## WEB / BLOG SYSTEM (2026)

A second, **editorial** surface layered on top of the foundations above — for landings, the blog index, and article pages. Same brand DNA (Work Sans display, Inter body, red used sparingly, ink-tinted depth) at a **smaller, denser scale** tuned for reading. Live demo: [`ui_kits/blog/index.html`](./ui_kits/blog/index.html) + [`ui_kits/blog/article.html`](./ui_kits/blog/article.html).

### What's different from the marketing/product foundations
| Aspect | Marketing / Product | Web / Blog (2026) |
|---|---|---|
| **Type scale** | Display 119 / H1 60 (`--t-*`) | Editorial: H1 48, article 40–46, body **18 / 1.78** (`--tw-*`) |
| **Body colour** | `#333` | `#2B2B33` |
| **Strokes** | `#999`/`#D2D2D2` | lighter hairlines `#E4E4E7` · `#E2E2E8` · `#ECECF1` |
| **Shadows** | `rgba(34,34,34)` tint | ink-tinted `rgba(0,0,23)` — card / elevated / hero |
| **High-impact bg** | flat ink `#000017` | navy **gradient** + blue/violet **glows** |
| **Radii** | card 16 / hero 20 | card 14 / hero-bento 26 / impact 32 / article photo 24 |

### Type
- **Display / titles:** Work Sans 300/400/500/600, tracking **−0.02 → −0.03em**, `text-wrap: balance`.
- **Body / UI:** Inter 400/500/600. Article body is **18px / 1.78** — generous leading for long reads.
- **Kicker / overline:** Inter 12px, `letter-spacing: .13em`, uppercase, brand red or muted.
- Helpers: `.tw-h1 .tw-article-title .tw-section .tw-h2 .tw-h3 .tw-body .tw-meta .tw-kicker` (tokens `--tw-*`).

### Buttons — `.pxs-btn` system
Pill (`100px`), Work Sans 500, `:active { transform: scale(.97) }`, transition `.15s cubic-bezier(.22,.61,.36,1)`. Hover only under `@media (hover:hover) and (pointer:fine)`.

| Class | Use |
|---|---|
| `--primary` | ink bg, white text — secondary CTA ("Ver recursos") |
| `--red` | brand red — primary CTA ("Crear cuenta", "Probar ahora") |
| `--sky` | `#E8F2FF` bg, ink text — CTA on light / inside sections |
| `--ghost-light` | transparent + `rgba(255,255,255,.32)` border, white text — on dark |
| `--sm` / `--lg` | size modifiers |

### Components (see Design System tab + blog kit)
- **Blog navbar (2nd level):** light bar, hairline top/bottom, "Blog hotelero" + categories as **text links** (not pills) with a 2px red underline on the active one + a pill search field. Not sticky.
- **Hero bento:** navy-gradient rounded section (radius 26), 6 equal glass cards (3×2), tag + title + author, "Últimas notas" header + ghost-light "Ver todas".
- **Post card:** 16:10 media (radius 16, soft shadow; hover `scale(1.04)` + title → red), red-dot tag, Work Sans title (clamp 2–3 lines), byline (avatar initial + author + date). **Wide variant** = horizontal `148px + 1fr`.
- **High-impact (ecosistema):** navy gradient + blue/violet glows, kicker + 42–44px title + sub, two large cards each with a visual panel (`drop-shadow` + glow) + 27px name + CTA sky. Hover `translateY(-5px)`.
- **Carousel:** center item in focus (`scale 1`), laterals dimmed (`opacity .5, scale .9`), 4:3 image cards with navy scrim + tag + title; pill dots (active = 22px ink bar); circular arrows.
- **Newsletter band:** `#F9F9F9`, radius 20, mail chip in sky + heading + sub + centered form (max 560).
- **Article:** centered header (max 900) → breadcrumb → Work Sans title (−0.03em) → 19px excerpt → byline + circular share buttons. Hero 21:9 (radius 24). Body grid **`190px · 1fr (820–920) · 290px`**, gap 50, container 1560. **Sticky TOC** with a **reading-progress bar** (grey rail + red fill) + scroll-spy (active section red). **Sticky rail:** sky-gradient "Probá gratis" card + newsletter card. Optional inline navy CTA; related grid of 3 on `#F9F9F9`.
- **Pagination:** pills `‹ 1 … N ›`, active ink, disabled at 40%.

### Content normalization (article body)
Editor-authored content varies wildly; normalize it so every article looks uniform:
- Force `font-family: Inter` on the whole body; Work Sans only on h1–h4. Neutralize inline `font/size/color/background` with `!important` + a JS sanitizer that strips those inline props while keeping layout.
- Fixed sizes/weights per element — don't trust the editor's.
- Bullets: editors often fake them with `<h4>/<p>` + a bold "•" → convert to a uniform bullet (blue dot `#2A6FDB`, normal weight) and drop `<br><br>`.
- Dedupe the title if the body repeats it as the first heading; remove empty headings/paragraphs.
- Images `max-width:100%`, radius 16, centered, soft shadow. Tables: borders `#ECECF1`, header `#F6F7FB`.

### Anti-patterns (web)
- Symmetric generic centered hero · 3 identical cards in a row with no hierarchy.
- Gradient **text** · decorative glassmorphism · side-stripe accent borders.
- Pure `#000`/`#fff` · black "glow" shadows.
- Inter in titles · border + strong shadow on the same card.
- Cramped/redundant nav pills (categories stay clean text).

---

## Iconography → see [`ICONOGRAPHY.md`](./ICONOGRAPHY.md)

## Gráficas (fondos de piezas sociales) → see [`GRAFICAS.md`](./GRAFICAS.md)

---

## Index of this system

```
.
├── index.html              ← project landing (links to kits + preview cards)
├── README.md               ← you are here
├── SKILL.md                ← agent / Claude Code skill entry
├── colors_and_type.css     ← the design tokens + semantic type
├── ICONOGRAPHY.md          ← icon system rules
├── GRAFICAS.md             ← reglas de fondo para gráficas: sin luna roja + degradados suaves
├── assets/                 ← logos, photography, screenshots
│   ├── pxsol-logo.svg              · OFFICIAL logotipo (ink PXSOL + red X) — light bg
│   ├── pxsol-logo-white.svg        · OFFICIAL logotipo (white PXSOL + red X) — dark bg
│   ├── pxsol-isotipo.svg           · OFFICIAL isotipo (PX mark) — light bg / favicon
│   ├── pxsol-isotipo-white.svg     · OFFICIAL isotipo (PX mark) — dark bg
│   ├── brand/                      · official raster fallbacks (logotipo/isotipo · negro/blanco PNG)
│   ├── photos/                     · real hotel photography
│   └── screens/                    · PMS app screenshots
├── preview/                ← 20 Design System tab cards (registered as assets)
└── ui_kits/
    ├── marketing-site/     ← Productos web 2026 (the Pxsol.com landing)
    │   ├── index.html              · landing demo · loads _ds_bundle.js
    │   ├── marketing.css
    │   └─ Logo · TopNav · Hero · FeaturesGrid · DarkBanner · ProductsGrid · FAQ · DemoCTA · Footer
    ├── blog/               ← Web / Blog 2026 (editorial surface)
    │   ├── index.html              · blog index demo · open this
    │   ├── article.html            · article page (TOC + reading progress + rail)
    │   ├── blog.css
    │   └─ BlogNav · HeroBento · PostsSection · HighImpact · Carousel · Newsletter · Pagination · CTAFinal · BlogFooter
    └── pms-app/            ← The PMS back-office app surface
        ├── index.html · pms.css
        └─ PMSSidebar · PMSTopBar · PMSReservations
```

### Components — how to consume them
Every kit section is a real, exported design-system component. The compiler bundles them into **`_ds_bundle.js`** and exposes them on the global **`window.PxsolDesignSystem_97380c`**. To use one in an HTML page (or a `@dsCard` preview):

```html
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js" …></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js" …></script>
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="/_ds_bundle.js"></script>
<script type="text/babel" data-presets="env,react">
  const { Hero, TopNav, Footer } = window.PxsolDesignSystem_97380c;
  ReactDOM.createRoot(root).render(<><TopNav active="Productos" /><Hero /><Footer /></>);
  React.useEffect ? null : null; // call lucide.createIcons() after render to paint icons
</script>
```

- **Do NOT** load the individual `.jsx` files via `<script type="text/babel" src>` — their `export` is unreachable from an inline script. Always go through `_ds_bundle.js`.
- Each component ships a sibling **`<Name>.d.ts`** documenting its props (open the Design System tab or read the file).
- Icons are Lucide: call `lucide.createIcons()` after every render pass.
- 21 components: **marketing** — `Logo` `TopNav` `Hero` `FeaturesGrid` `DarkBanner` `ProductsGrid` `FAQ` `DemoCTA` `Footer`; **blog** — `BlogNav` `HeroBento` `PostsSection` `HighImpact` `Carousel` `Newsletter` `Pagination` `CTAFinal` `BlogFooter`; **pms** — `PMSSidebar` `PMSTopBar` `PMSReservations`.

### Caveats up front (read me)
1. **GitHub repo `<usuario>/desing_system_web` was not connected** when this system was built. The token values here are reverse-engineered from Figma; cross-reference if/when you connect that repo.
2. **Logo — use the official asset files ONLY.** `assets/pxsol-logo*.svg` (logotipo) and `assets/pxsol-isotipo*.svg` (isotipo) are Pxsol's real brand vectors. **Never** recreate the logo by hand (typeface + a drawn X) — it is wrong every time. Light bg → `pxsol-logo.svg`; dark bg → `pxsol-logo-white.svg`. The `<Logo>` component renders these files.
3. **Web fonts:** `Work Sans` is **self-hosted** from the brand's uploaded variable fonts (`fonts/WorkSans-VariableFont_wght.ttf` + italic), wired via `@font-face` in `colors_and_type.css`. `Inter` (product UI) is delivered from the Google Fonts CDN. `JetBrains Mono` (`--font-mono`) is referenced with a system fallback stack (`ui-monospace, SFMono-Regular, … Menlo`) until its file is uploaded.
4. Icons are Lucide via CDN. If the brand owns custom icon SVGs, drop them in `assets/icons/` and the kits will fall back to them.

---

## Appendix — HubSpot implementation notes (technical)

> Only relevant when the system renders on top of Pxsol's current HubSpot theme; **not part of the visual language**.

- The theme's global header (`.px-header`) is `position: absolute; top: 0; z-index: 9999` (out of flow) → every first section needs a **top offset of ~70px**, or a hero that absorbs it.
- The theme's `main.css` applies a global `letter-spacing` → reset it inside the content container.
- Edge cache has a long TTL (~10 min – 10 h) → live changes lag; verify with a cache-ignoring preview.


## Banco de imágenes (`assets/banco/`)

250 imágenes oficiales extraídas del Figma "PRODUCTOS", organizadas igual que el archivo — una carpeta por producto — más carpetas COMPARTIDAS que se usan en cualquier diseño. Explorá todo en la card **Banco / Explorador** del tab Design System (`preview/30-banco-imagenes.html`); el índice programático es `assets/banco/banco-manifest.js` (`window.BANCO`).

**Compartido (usar en cualquier producto):**
- `personas/` — 22 fotos de personas con nombres descriptivos (`recepcionistas-mostrador.jpg`, `mujer-piscina-celular.jpg`, `conserje-uniforme.png` recortado…). Para heros, testimonios, banners de cualquier producto.
- `escenas/` — fotos de hotel sin gente (`lobby-hotel.jpg`, `resort-vista-aerea.jpg`, `hotel-fachada-palmeras.jpg`).
- `mockups/` — 29 dispositivos con pantallas Pxsol: `iphone-12/13/14/15/16-pro*.png`, `macbook-air-*.png`, `realme-11.png`, `duo-telefonos-*.png`, renders 3D `render-01..09.png`, `tablet-pos.png`, `instagram-story-marco.png`.
- `iconos-productos/` — los iconos SVG oficiales de cada producto (motor, channel, crm, web, ads, erp, b2b, gds, pos, conversaciones, gestor-de-reputacion).
- `paletas/` — las 14 tarjetas de paleta oficiales (Oscuro/Base/Claro) tal como están en el tablero de colores 2026; los valores ya viven como tokens `--prod-*`.
- `portadas/` — artes de portadas PPT del ecosistema.

**Por producto** (arte de tableros Behance, screenshots de app, historias IG): `pms/` (29) · `motor-de-reservas/` (7) · `channel-manager/` (16, incluye logos de OTAs) · `gds/` (5) · `pagina-web/` (10, heros de sitios en dispositivos) · `crm/` (22) · `erp/` (13) · `pos/` (5) · `pxsol-ads/` (14, incluye 2 artes SVG) · `pxsol-b2b/` (7) · `gro/` (13) · `huesped/` (23, la app del huésped) · `agentes-ia/` (25: los avatares 3D oficiales de los agentes — Recepción, Reservas, Revenue, Customer Experience, Marketing, Operaciones y Pxsol IA; el producto Agentes IA engloba varios agentes. Cada agente viene en 3 formas: recorte base sosteniendo su objeto (`agente-<x>.png`, con alpha), círculo relleno con anillo (`-circulo.png`) y solo aro transparente (`-aro.png`) — compuestos con la geometría exacta del Figma. Son contenido COMPARTIDO: usables en cualquier diseño).

Reglas de uso: el arte de un producto puede aparecer en diseños de otros productos (ecosistema), pero su **color** sigue siendo el de su rampa `--prod-*`. Los archivos con nombre hash vienen así del Figma — el explorador los muestra visualmente. No recrear estas imágenes a mano: usar siempre el archivo del banco.


## Components index

> **Intentional additions** (not in the Figma kit, by design): `TopNav`, `Hero`, `FeaturesGrid`, `DarkBanner`, `ProductsGrid`, `FAQ`, `DemoCTA`, `Footer`, `BlogNav`, `HeroBento`, `PostsSection`, `HighImpact`, `Carousel`, `Pagination`, `BlogFooter`, `PMSSidebar`, `PMSTopBar`, `PMSReservations` — these are intentional recreations of the live pxsol.com marketing site, blog, and PMS app surfaces, confirmed as additions beyond the kit's vocabulary. El vocabulario del kit vive en `ui_kits/figma-kit/` e `ui_kits/icons/`.

Todos los componentes compilados en `_ds_bundle.js` (`window.PxsolDesignSystem_97380c`):

**Marketing site:** Logo · TopNav · Hero · FeaturesGrid · DarkBanner · ProductsGrid · FAQ · DemoCTA · Footer
**Blog:** BlogNav · HeroBento · PostsSection · HighImpact · Carousel · Newsletter · Pagination · CTAFinal · BlogFooter
**PMS app:** PMSSidebar · PMSTopBar · PMSReservations
**Kit Figma (`ui_kits/figma-kit/`):** Avatar · BadgeDark · BotonIcono · BotonMenu · BotonPrimario · BotonPrimario2 · BotonSecundario · Botones · CardsPrecios · CTA · DownloadCard · LogoPXSol · MarcoMenu · MenuItem · MenuTitle · Notification · SectionItems · SwitchCard · UserImagesUserImages · ButtonSolid · ButtonOutline · Switch2 · Divider · KitIcon · IconCalendarSearch · IconUnlock · IconMail · IconChevronRight2 · IconsCheck24px · AtomIcon24Add · AtomIcon24AngleRight · AtomIcon24Union · GithubOriginal · TwitterOriginal · FacebookOriginal
**Iconos (`ui_kits/icons/`):** Icon — 418 glifos por nombre (`<Icon name="AtomIcon24User" size={20} />`; ver `Icon.d.ts` para el índice completo).

No están (a propósito) las familias del kit que son librerías externas Material/Joy/MUI o mockups de dispositivo: Button (M3), Button Group, Checkboxes, Radio buttons, Switch (M3), FormControl, Input-outline, List item, Segment-dark, Search bar-dark, Icon button-dark, icon-button, Progress, Divider (Joy), iPhone 12 Pro, Mobile, Screen iPhone 12 Pro, Building Blocks/*, button.

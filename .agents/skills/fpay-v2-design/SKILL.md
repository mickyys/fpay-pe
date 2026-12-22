---
name: fpay-v2-design
description: Sistema de diseño de la versión 2 del sitio Fpay Perú (rutas /v2). Úsalo al crear o modificar páginas, componentes, formularios, tarjetas, botones o documentos legales de la v2, o al añadir una página hija nueva. Define el tema verde sobre gris (Lato), los tokens, el patrón de rutas /v2 con SiteLink y ThemeScope, y los componentes compartidos ya implementados.
---

# Fpay v2 · sistema de diseño

La v2 es el **mismo sitio** con otro estilo, inspirado en el checkout de Falabella (verde pistacho, Lato, tarjetas blancas sobre gris). La v1 (`/`) no se toca.

## Arquitectura de rutas

- `src/app/(site)/` · sitio v1 con layout raíz (Header, Footer, `ThemeScope`).
- `src/app/(site)/v2/**` · páginas propias de v2 (home, tasas, calculadora, reclamos, legales, FAQ). Una página v2 **existe como archivo**; si no existe, `/v2/<ruta>` cae al rewrite de `next.config.ts` y muestra la página v1 con el tema v2.
- `src/app/(checkout)/` · layout raíz separado (sin Header/Footer del sitio) para `/v2/pago`. El rewrite excluye `pago`.
- `ThemeScope` pone `data-theme="v2"` cuando la URL empieza por `/v2`. Todo el tema vive en `globals.css` bajo `[data-theme="v2"]`.
- **Enlaces internos**: usar siempre `@/components/SiteLink` (nunca `next/link`) para conservar el prefijo `/v2`.

## Tokens (globals.css)

| Token | v2 | Uso |
|---|---|---|
| `brand` | `#6fa300` | Botones rellenos (texto blanco), acentos |
| `brand-dark` | `#4d7d00` | Texto/enlaces verdes (contraste AA), hover |
| `green-bright` | `#8fca00` | Línea de cabecera, acentos decorativos |
| `green-soft` / `blue-50` | `#f1f8e0` | Fondos de íconos, chips, estado activo |
| `navy` / `ink` | `#333333` | Titulares y texto |
| `muted` | `#666666` | Texto secundario |
| `line` | `#e7e7e7` | Bordes |
| `surface` | `#eeeeee` | Fondo de página (las tarjetas son blancas encima) |
| `ck-*` | verdes/grises de referencia | Solo checkout (`#8fca00` pistacho, `#aad63e` logo) |

Usar clases con tokens (`text-brand-dark`, `bg-green-soft`, `text-navy`…), no hex. El tema los reasigna, así el mismo componente sirve en v1 y v2. Los hex fijos heredados de v1 se anulan con selectores `[class*="..."]` en `globals.css`.

## Reglas visuales

- **Fuente**: Lato 400/700. Nada de `font-extrabold` (el tema lo baja a 700). Titulares en `font-bold`, sin tracking negativo fuerte.
- **Fondo y tarjetas**: página `#eee`, secciones alternas `bg-white`, tarjetas `rounded-[5px] bg-white shadow-[1px_1px_5px_rgba(0,0,0,0.08)]`. Radio siempre 5px (el tema fija `rounded-xl/2xl/3xl` a 5px).
- **Botón primario**: `min-h-12 rounded-md px-6 text-[13px] font-bold uppercase tracking-[1px] bg-brand text-white hover:bg-brand-dark`. Secundario: `border border-brand bg-white text-brand-dark hover:bg-green-soft`. Sobre verde: `bg-white text-brand-dark`.
- **Eyebrow**: `text-xs font-bold uppercase tracking-[0.16em] text-brand-dark`. Titular de sección: `text-3xl sm:text-4xl font-bold text-navy`.
- **Íconos**: lucide dentro de círculo `size-12 rounded-full bg-green-soft text-brand-dark`; en hover de tarjeta se rellenan `bg-brand text-white`.
- **Stepper / línea de tiempo**: círculos `bg-brand` unidos por línea `h-0.5 bg-brand` (ver home "Primer ingreso" y tasas "Así llega tu dinero").
- **Cabecera de página**: `border-b-[3px] border-b-green-bright bg-white`, ruta de navegación, ícono en círculo, h1, subtítulo.
- **Selección**: borde `1.5px` verde + sombra `1px 1px 5px rgba(0,0,0,.14)` (opciones de pago, `details[open]`).
- **Pie**: fondo `#333`.
- **Foco**: outline verde `#8fca00` visible en todo elemento interactivo; objetivos táctiles ≥ 44px.
- **Movimiento**: transiciones de 200ms; `prefers-reduced-motion` ya se respeta globalmente.
- **Copy**: español neutro, sin inventar cifras. Los datos clave ya existentes: sin costo por recibir pagos, 6 días desde la entrega, adelanto de pagos.

## Componentes compartidos

- `PageHeroV2` · cabecera de páginas hijas (`eyebrow`, `title`, `icon`, hijos = subtítulo).
- `LegalV2` + `LegalToc` · documentos legales: secciones en tarjetas, tabla de contenido sticky con scroll-spy; si el documento tiene <2 títulos, columna única sin TOC. Entrada: JSON de `src/content/*.json` (`{t:"h"|"p"|"li", text}`).
- `SiteLink`, `ThemeScope` · ver arquitectura.
- `components/checkout/*` · `CheckoutHeader`, `Stepper`, `PaymentStep`, `CheckoutFooter` (ruta `/v2/pago`, datos de ejemplo).
- Se reutilizan sin cambios: `Calculator`, `ClaimsForm`, `Faq`, `FaqDirectory`, `Header`, `Footer`.

## Cómo añadir una página hija v2

1. Crear `src/app/(site)/v2/<ruta>/page.tsx` (server component) con `metadata`.
2. Abrir con `<PageHeroV2 …>`; contenido en `mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16`.
3. Enlaces con `SiteLink`; tarjetas y botones según las reglas de arriba.
4. Si es un documento legal, usar `LegalV2` con su JSON.
5. Si necesita color nuevo, añadir token en `globals.css` y reasignarlo en `[data-theme="v2"]`; no usar hex sueltos.
6. Verificar: `npx tsc --noEmit`, `npm run lint`, abrir `/v2/<ruta>` a 1440px y a 375px.

## Accesibilidad (mínimos)

Contraste AA (texto verde siempre `brand-dark`, nunca `#8fca00` sobre blanco), `aria-label` en navs, `aria-current` en paso/página activa, `role="radiogroup"` en selectores tipo radio, orden de foco lógico.

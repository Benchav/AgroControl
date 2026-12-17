# AgroControl v2 · Diseño editorial de campo + navegación móvil nativa

Fecha: 2026-12-17 · Rama: `feat/diseno-editorial-movil` · Base: `master` (`7e34f31`)
Producción actual: https://agrocontrol-tan.vercel.app

## Objetivo

Llevar la demo de portafolio de «SaaS limpio» a una identidad visual propia y más profesional
(registro editorial agronómico: serif de alto contraste, mono técnica, papel cálido, verde tinta,
texturas topográficas y jerarquía tipo cuaderno de campo) y, en teléfonos móviles, sustituir el
menú hamburguesa lateral por una **barra de navegación inferior tipo app nativa** con pestaña
central destacada y hoja «Más».

## Diagnóstico (por qué sigue siendo genérico)

- Estructura de tarjetas blancas `rounded-2xl` + sombra suave idéntica entre KPIs, secciones y
  módulos: parece plantilla shadcn sin firma propia.
- Etiquetas y microtextos en la misma sans (`Plus Jakarta Sans`): falta contraste tipográfico
  técnico (sin mono, sin numeración, sin mayúsculas espaciadas).
- Dashboard: cuatro KPIs en tarjetas separadas + tarjeta de salud aparte; composición esperable.
- Sidebar móvil (`Sheet`) es patrón web; el usuario pidió navegación inferior tipo app nativa.
- Sin metadatos de app (manifest, safe-area, `viewport-fit=cover`) para sentirse app en teléfono.

## Dirección de arte v2 · «Cuaderno de campo de precisión»

- **Tipografías:** `Fraunces` (titulares, itálica de acento, números grandes) + `Plus Jakarta Sans`
  (UI) + **`JetBrains Mono`** (etiquetas, códigos, ejes, fechas, tags). Cargadas en `index.html`.
- **Paleta:** papel cálido `--background 48 28% 95%`, tinta `--foreground 160 35% 8%`, verde bosque
  `--primary 158 60% 19%`, señal lima (acentos sobre oscuro), arcilla `--clay` (variedad cromática),
  azul agua y ámbar semánticos; bordes hairline `--border 150 12% 80%`.
- **Motivos:** curvas de nivel topográficas (`public/topo-light.svg` / `topo-dark.svg`), líneas de
  cultivo, esquinas técnicas (`corner-ticks`), numeración mono de secciones (`01 — Producción`).
- **Componentes:** tarjetas con borde hairline y sombra mínima; `Badge` mono mayúsculas; inputs y
  selects `rounded-lg`; panel héroe oscuro con anillo de salud integrado; tooltips de gráfica
  personalizados (Fraunces + mono).
- **Móvil nativo:** `viewport-fit=cover`, manifest web, `BottomNav` fijo (5 pestañas: Inicio,
  Cultivos, **Riego** central elevada, Catálogo, Más) con `env(safe-area-inset-bottom)`, hoja
  inferior `vaul` para Recomendaciones/Comunidad/Perfil/cerrar sesión. Sidebar clásica solo ≥768 px.

## Etapas (un commit por etapa)

- [x] **E1 · Base v2**: fuentes (Fraunces itálica + JetBrains Mono), tokens, `topo-*.svg`,
  utilidades (`bg-topo-*`, `corner-ticks`, `.eyebrow`), primitivos (Card, Button con variante
  `signal`, Badge mono, Input/Select), `BrandLogo` con subtítulo «Agricultura de precisión»,
  `PageHeader` editorial con `index`, `ProgressRing` con clases de valor/track/barra. Gate: `tsc` OK.
- [x] **E2 · Shell + navegación móvil**: `AppSidebar` editorial (grupos numerados, activo lima,
  temporada, usuario, contraste afinado), `AppLayout` (header con safe-area, sin hamburguesa en
  móvil, `BottomNav`), `BottomNav` + Drawer «Más» (safe-area, holgura), `index.html`
  (manifest/safe-area), `public/manifest.webmanifest`.
- [x] **E3 · Autenticación v2**: `AuthShell` con topo, features numeradas y stats mono; login y
  registro con titulares editoriales, etiquetas mono, campos refinados y ficha demo. QA: login
  valida, muestra contraseña, guarda sesión y navega a `/dashboard`.
- [x] **E4 · Dashboard v2**: panel héroe oscuro con saludo editorial, métricas tipo ledger y anillo
  de salud integrado; producción con etiquetas, tooltip propio y eje 0/25/50/75/100; dona con
  leyenda numerada, micro-barras y centro `5 cultivos`; crecimiento con ritmo; alertas ámbar.
  QA: contadores 10 / 5 días / 245 L / 2, 6 barras, 5 sectores, anillo 83 %.
- [x] **E5 · Módulos**: firma v2 en Cultivos, Riego, Catálogo, Recomendaciones, Comunidad, Perfil
  y NotFound (códigos mono, hairline, topo). QA: Catálogo L010 + ficha; Recomendaciones 4×4 → CTA
  abre `/cultivos?nuevo=1`; Comunidad envía mensaje con autoscroll; Perfil guarda y actualiza
  hero/sidebar con toast; Riego 4×2 → 160 L/día y 30 min/sesión; 404 con marca.
- [x] **E6 · QA y despliegue**: gates (`test` 4/4, `tsc`, `build`); **30/30** rutas × 390/768/1440
  sin overflow; BottomNav solo 390 (74 px alto, 5 pestañas ≥56 px, oculta a 768/1440 con sidebar
  255 px y trigger 44 px); holgura inferior 67 px en Perfil; hoja «Más» y logout OK; foco/contraste
  previos mantenidos. Merge `--no-ff`, push y verificación de producción.

## Criterios de aceptación

- Bottom nav visible solo <768 px, fija, con safe-area, sin tapar contenido (`padding-bottom` en
  `main`), 5 destinos alcanzables + hoja «Más» con Recomendaciones, Comunidad, Perfil y logout.
- En ≥768 px se mantiene sidebar lateral y no aparece la barra inferior.
- Sin overflow (`scrollWidth === clientWidth`) en 390/768/1440 en todas las rutas.
- Contraste de textos ≥4.5:1; foco visible con Tab real; targets táctiles principales ≥44 px.
- `npm test` (4/4), `tsc --noEmit`, `npm run build` en verde; producción verificada por HTTP,
  assets y navegador.

## Riesgos y rollback

Cambios de UI/estilos y navegación; sin backend ni datos. Rollback: `git revert` del merge o
volver a `7e34f31` y push. La rama `BottomNav` solo renderiza en `AppLayout`, por lo que auth y
404 no la muestran.

## Estado

- [x] E1–E6 completadas y verificadas el 2026-12-17.
- Evidencia: capturas `agro-v2-*.png` en `/home/jb/workspace/` (login, dashboard, perfil, hoja «Más»); producción: `agro-v2-prod-dashboard-1440.png`, `agro-v2-prod-dashboard-390.png`.
- Integración: commits `ea6adb6`…`ca39974` en `feat/diseno-editorial-movil`; merge `--no-ff` `04df5e9` en `master`; deploy de producción Ready `agrocontrol-c32b7wxbt-benchavs-projects.vercel.app` (assets `index-u2grFeAG.js` / `index-CF3QkcKT.css`), verificado en navegador el 2026-12-17.

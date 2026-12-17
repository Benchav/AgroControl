# Rediseño profesional de AgroControl (demo de portafolio)

Fecha: 2026-12-17 · Rama: `feat/rediseno-profesional` · Base: `master` (`2ad9338`)
Producción: https://agrocontrol-tan.vercel.app (proyecto Vercel `agrocontrol-tan`, equipo `benchavs-projects`)

## Objetivo

Elevar la calidad visual y de experiencia de la demo pública **AgroControl** (no confundir con Agrosystem) para mostrarla en el portafolio: login/registro, shell de navegación y todos los módulos, manteniendo intacta la lógica de demo (datos mock locales, sin backend).

## Diagnóstico con evidencia

Capturas base en `/home/jb/workspace/agro-before-*.png` (tomadas de la URL de producción; los bundles `index-BGc7Vxx2.css` / `index-BQtbg8h0.js` coinciden con el build de `master`).

| Área | Problema observado | Evidencia |
| --- | --- | --- |
| Marca | El título y header dicen "Gestión de Huertas", no AgroControl. `index.html` conserva OG de Lovable. | `index.html`, `AppLayout.tsx:11` |
| Sidebar | Fondo `bg-gradient-primary` plano, sin estado activo, "Cerrar sesión" mezclado con la navegación, sin usuario. | `AppSidebar.tsx:34-64`, captura `agro-before-dashboard.png` |
| Header | Vacío a la derecha; sin notificaciones ni menú de usuario. | `AppLayout.tsx:12-17` |
| Login / Registro | Card genérica sobre gris, enlaces con `<a href>` (recargan la app), sin mostrar contraseña, sin jerarquía de marca. | `Loguin.tsx`, `Register.tsx`, `agro-before-login.png` |
| Dashboard | KPIs con estilos mezclados; gráfica de pastel sin leyenda; "245L" sin unidad; card de alertas plana. | `Dashboard.tsx`, `agro-before-dashboard.png` |
| Cultivos / Catálogo | Catálogo muestra campos cruzados (Luz → nº plantas, Agua → fecha); sin búsqueda/filtros en cultivos. | `Catalogo.tsx:78-127` |
| Riego | Hero plano verde, resultados con `pre` ASCII, sin validación. | `Riego.tsx:225-260` |
| Comunidad | El envío de mensajes no agrega nada al estado. | `Comunidad.tsx:66-71` |
| General | Sin tipografía definida, radios y sombras mínimos, sin motion; `lovable-tagger` activo en dev; sin tests. | `tailwind.config.ts`, `vite.config.ts` |

## Dirección de arte

- **Marca**: AgroControl · "Agricultura inteligente, decisiones precisas". Logotipo SVG propio (brote + engranaje estilizado) en `BrandLogo`.
- **Paleta**: verde bosque (`--primary` 152 58% 24%), lima para acentos sobre oscuro, papel cálido (`--background` 75 25% 96%), blanco para tarjetas, ámbar (`--warning`) y azul agua (`--water`) semánticos.
- **Tipografía**: `Fraunces` (display, títulos) + `Plus Jakarta Sans` (UI). Cargadas en `index.html`.
- **Radios**: `--radius: 1rem` con escala completa en Tailwind (sm→3xl). Sombras suaves `md/lg/glow`.
- **Sidebar**: verde profundo `brand-mesh`, grupos Principal / Análisis / Cuenta, estado activo con barra lima + fondo blanco/10, usuario y salida al pie.
- **Motion**: `Reveal` (IntersectionObserver), `AnimatedNumber`, `ProgressRing`, keyframes `fade-in/up`, `scale-in`, `float`, `drift`; respeto a `prefers-reduced-motion` y pestaña oculta.
- **Auth**: layout split-screen (panel de marca oscuro + formulario en papel), enlaces con `Link`, mostrar/ocultar contraseña, validación accesible y aviso de modo demo.

## Etapas (un commit atómico por etapa)

- [x] **E1 · Sistema de diseño y base**: tokens CSS, Tailwind (fuentes, radios, sombras, keyframes), `index.html` (SEO/lang/fuente/favicon), `BrandLogo`, `Reveal`, `AnimatedNumber`, `ProgressRing`, `PageHeader`, `lib/riego.ts` + tests Vitest, quitar Lovable. Gate: `npm test` (3/3), `tsc`, `build` OK.
- [x] **E2 · Autenticación**: `AuthShell`, rediseño de `Loguin` y `Register` (validación, mostrar contraseña, loading, toasts, navegación SPA). Gate: gates + QA navegador 390/1440 (sin overflow, validación y login → `/dashboard` verificados).
- [x] **E3 · Shell de aplicación**: `AppSidebar` (grupos, activo, usuario, salir), `AppLayout` (header sticky con notificaciones y menú de usuario, main responsive). Gate: gates + QA (7 enlaces de 44 px, colapso 40 px, sheet móvil 288 px con cierre, badge de notificaciones funcional).
- [x] **E4 · Dashboard**: KPIs consistentes, gráficas con leyenda/unidades/tooltip, alertas, estado de la huerta. Gate: gates + QA (contadores finales 10/5 días/245 L/2, 6 barras, 5 segmentos, tooltip “Mar · 68 kg”, anillo 83 %, 390/1440 sin overflow).
- [x] **E5 · Control de cultivos**: resumen, búsqueda/filtro, grid de tarjetas, diálogo crear/editar/eliminar con validación. Gate: gates + QA (crear lote → 11/130, editar L001, búsqueda “pepino” → 1, filtro Alerta → 1, empty state, móvil 390 sin overflow).
- [x] **E6 · Riego**: hero, configurador con validación, resultados con SVG esquemático, 3D y beneficios. Gate: gates + QA (4×2 → 8 m² / 6 líneas / 80 goteros / 160 L/día con 30 min por sesión, validación vacía, guardar con toast, SVG, iframes 3D cargan, móvil 390 sin overflow, tests 4/4).
- [x] **E7 · Catálogo**: búsqueda, tarjetas correctas (sin campos cruzados), detalle con notas. Gate: gates + QA (10 tarjetas, búsqueda “albahaca” → 1, ficha con notas, CTA a `/cultivos`, 390/768/1440 sin overflow).
- [x] **E8 · Recomendaciones**: segmentador 2×2/4×4, tarjetas con chips de plantas, CTA funcional. Gate: gates + QA (toggle 4×4 cambia las 3 tarjetas y `aria-pressed`, CTA abre el diálogo en `/cultivos?nuevo=1`, móvil sin overflow).
- [x] **E9 · Comunidad**: chat funcional (envío real + autoscroll), temas y normas. Gate: gates + QA (mensaje propio agregado con hora y autoscroll, toast en temas, fix overflow móvil 390 = 390).
- [x] **E10 · Perfil**: hero de usuario, formularios funcionales con toasts, switches, seguridad, estadísticas. Gate: gates + QA (guardar perfil actualiza hero/header/sidebar vía sesión reactiva, contraseña validada + toast, switch cambia, 390 sin overflow).
- [x] **E11 · Cierre**: `NotFound`, README, limpieza de artefactos Lovable. Gate: gates + QA final (30/30 rutas 390/768/1440 sin overflow, foco visible con Tab real, contraste 15.37/5.65/7.07:1, login→dashboard, logout limpia sesión, registro OK).
- [x] **E12 · Integración**: merge `--no-ff` a `master` (`9759aed`), push y deploy Vercel `agrocontrol-ln3majc6q-benchavs-projects.vercel.app` Ready en 22 s. Producción sirve `assets/index-0kl4-cce.js` + `assets/index-CEKBgDpm.css`, título AgroControl, cadenas nuevas en el bundle y verificación en navegador (Fraunces, “Buenas tardes, María”, KPIs 10 / 5 días / 245 L / 2, 6 barras, sin overflow).

## Criterios de aceptación

- `npm test` y `npx tsc -p tsconfig.app.json --noEmit` y `npm run build` en verde en cada etapa.
- Sin overflow horizontal (`scrollWidth === clientWidth`) a 390, 768 y 1440 px en todas las rutas.
- Botones e interacciones clave ≥ 44 px; foco visible con Tab real; contraste de texto normal ≥ 4.5:1.
- Login → dashboard, registro, crear lote, calcular riego, enviar mensaje y guardar perfil funcionando en navegador real.
- Producción actualizada y verificada por HTTP + bundle.

## Riesgos y rollback

- Cambios solo de UI/lógica de demo; sin backend ni variables de entorno. Rollback: `git revert` del merge o `git checkout master && git reset --hard <sha anterior>` y push; Vercel redepliega.
- Datos mock (`plantsData`, etc.) no se eliminan; se amplían helpers puros.
- Dependencia nueva: `vitest` (dev). Sin impacto en runtime.

## Validación

- Navegador real (Browser Use) sobre `npm run preview` en `http://127.0.0.1:4173`: recorrido de todas las rutas, interacciones y métricas DOM.
- Post-deploy: `curl` a la URL de producción, comparación de assets y comprobación de cadenas distintivas en el bundle nuevo.

## Estado

- [x] Rama y plan creados.
- [x] E1–E12 completadas.
- Integración: merge `9759aed` en `master`; deploy de producción Ready y verificado el 2026-12-17 (https://agrocontrol-tan.vercel.app).
- Evidencia QA local: capturas `agro-e*-*.png` y `agro-final-*.png` en `/home/jb/workspace/`; producción: `agro-prod-login-1440.png`, `agro-prod-dashboard-1440.png`.
- Nota post-integración: los únicos commits posteriores son de documentación (este plan); no cambian el bundle funcional.

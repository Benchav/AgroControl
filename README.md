# AgroControl

Demo de portafolio de una plataforma de gestión agrícola: monitorea lotes de cultivo, diseña tu
sistema de riego por goteo, consulta recomendaciones de siembra y comparte en la comunidad.

**Demo en vivo:** https://agrocontrol-tan.vercel.app

> Proyecto demo 100 % frontend (sin backend). Los datos son de ejemplo y la sesión/perfil se guardan
> solo en tu navegador.

## Módulos

- **Acceso y registro:** validación de formularios, mostrar/ocultar contraseña, fortaleza de
  contraseña, sesión con «mantener sesión abierta» y modo demo.
- **Dashboard:** KPIs, producción histórica, distribución de cultivos, progreso de crecimiento,
  estado de la huerta y alertas recientes.
- **Control de cultivos:** resumen de lotes y plantas, búsqueda, filtro por estado y CRUD de lotes
  (crear, editar y eliminar) en un diálogo accesible.
- **Gestión de riego:** configurador de riego por goteo que calcula materiales, goteros y caudal
  diario, con esquema de instalación y dos modelos 3D interactivos.
- **Catálogo de cultivos:** fichas con búsqueda, filtro, estado, notas de manejo y detalle.
- **Recomendaciones:** combinaciones para espacios de 2 × 2 m y 4 × 4 m, con distribución sugerida
  y consejos.
- **Comunidad:** chat funcional con envío de mensajes y autoscroll, temas populares y normas.
- **Perfil:** edición de datos personales, preferencias de notificación, cambio de contraseña y
  estadísticas.

## Stack

- React 18 + TypeScript + Vite 5
- Tailwind CSS 3 + shadcn/ui (Radix UI) + Lucide Icons
- Recharts para visualizaciones
- React Router 6, Sonner (toasts), React Query (proveedor base)
- Vitest para pruebas unitarias de la lógica de riego

## Desarrollo

```bash
npm install
npm run dev        # servidor local en http://localhost:7474
npm test           # pruebas unitarias
npm run build      # build de producción
npm run preview    # sirve el build localmente
```

### Modo demo

Para entrar usa cualquier correo válido y cualquier contraseña. Los lotes editados, el perfil y las
notificaciones viven únicamente en el estado/localStorage del navegador.

## Estructura

```
src/
  components/     UI, layout (AppLayout/AppSidebar), auth, marca y motion
  data/           datos de ejemplo (lotes, notificaciones, gráficas, chat)
  hooks/          use-session, use-mobile
  lib/            lógica pura (auth demo, cálculo de riego, utils)
  models/         tipos del dominio
  pages/          Dashboard, Cultivos, Riego, Catalogo, Recomendaciones, Comunidad, Perfil, auth
docs/plans/       plan de rediseño con etapas y evidencia de QA
```

## Diseño

- Paleta «agrotech»: verde bosque, lima y papel cálido; tokens HSL en `src/index.css`.
- Tipografía editorial: **Fraunces** para titulares y **Plus Jakarta Sans** para interfaz.
- Barra lateral oscura con estado activo, header sticky con notificaciones y menú de usuario.
- Componentes de motion accesibles (`Reveal`, `AnimatedNumber`, `ProgressRing`) que respetan
  `prefers-reduced-motion`.

## Despliegue

Configurado para Vercel (`vercel.json` con rewrites SPA). Cada push a `master` redepliega la demo.

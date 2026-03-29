# Vigia Ciudadana

Plataforma de monitoreo ciudadano de obra pública en México con computer vision.

## Stack

- **Framework**: Next.js 14 App Router (sin carpeta `src/`)
- **Lenguaje**: TypeScript strict
- **Estilos**: Tailwind CSS + shadcn/ui (tema neutral)
- **Mapas**: Mapbox GL JS + react-map-gl
- **Base de datos**: PostgreSQL + PostGIS via Prisma ORM
- **Almacenamiento**: Cloudflare R2 / AWS S3 para imágenes
- **Package manager**: pnpm (NUNCA usar npm ni yarn)

## Convenciones

### General
- **NUNCA** usar `npm` o `yarn`. Solo `pnpm`.
- Sin carpeta `src/`. Todo desde la raíz del proyecto.
- Español para UI y textos visibles al usuario. Inglés para código (variables, funciones, tipos).
- Import alias: `@/*` apunta a la raíz del proyecto.

### Base de datos
- Datos geoespaciales con PostGIS.
- Queries geoespaciales complejas con raw SQL (`prisma.$queryRaw`) cuando Prisma ORM no sea suficiente.
- Solo guardar URLs de imágenes en la DB, nunca blobs.
- Nombres de tablas/columnas en snake_case via `@@map` y `@map` en el schema de Prisma.

### Reportes ciudadanos
- Anónimos por default (`anonimo: true`).
- Validar que coordenadas estén dentro de México.
- Imágenes se suben a S3/R2 y se guarda solo la URL.

### Estructura de carpetas
```
app/(public)/     — Mapa público, búsqueda de obras, reportes
app/(report)/     — Flujo de reporte ciudadano (foto + ubicación + descripción)
app/api/          — API routes (obras, reportes, análisis de imagen)
components/ui/    — Componentes shadcn/ui
components/map/   — Componentes del mapa
components/report/— Componentes del flujo de reporte
lib/prisma/       — Cliente y utilidades de Prisma
lib/geo/          — Utilidades geoespaciales
lib/vision/       — Integración con API de análisis de imágenes
types/            — Tipos compartidos de TypeScript
prisma/           — Schema de Prisma
```

### Comandos
```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build de producción
pnpm lint         # ESLint
pnpm prisma generate  # Generar cliente Prisma
pnpm prisma db push   # Sincronizar schema con DB
```

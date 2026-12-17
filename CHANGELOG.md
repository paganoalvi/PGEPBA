# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [Sin publicar]

### Cambiado
- El repositorio pasa a ser un monorepo: el código de ambos modelos vive en `main`, dentro de `apps/`, y la documentación se unifica en `docs/`.
- Se quitan los PDFs provisorios de documentación para desarrolladores; la documentación técnica pasa a `docs/*.md`.
- `sitoCompleo.js` → `sitioCompleto.js`, `general-assets.js` → `general_assets.js` y `Planilla - Functions.js` → `planilla_functions.js`.
- Los HTML del cliente se renombran para coincidir con sus `include()` (`javascript`, `javascriptReceta`, `javascriptGraficos` y `javascriptSelects`).

### Agregado
- Sección "Lo que se viene" en el README: prototipo de la versión mobile (Android) con capturas y enlace a la APK de prueba.
- `appsscript.json` por modelo (runtime V8, zona horaria `America/Argentina/Buenos_Aires` y configuración de la web app).
- Soporte para clasp (`.clasp.json.example` y scripts de npm).
- ESLint y CI de GitHub Actions.
- Documentación de arquitectura, despliegue y permisos.
- Licencia MIT.

### Corregido
- Prestador de servicios: al eliminar un servicio de la calendarización se reasignaba una `const` (`TypeError: Assignment to constant variable`).
- `javaScriptSelects` tenía extensión `.js` pero es una plantilla HTML con `<script>`.
- `doGet()` referenciaba la página inexistente `PaginaYaCasi`. Era código muerto porque la propiedad `paqueteForms` nunca se asigna.

## [1.0.0] - 2025-08-21

- Primera versión entregada de los modelos Productor de bienes y Prestador de servicios.

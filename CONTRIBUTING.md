# Cómo contribuir

1. Crear una rama desde `main` con un prefijo según el tipo de cambio: `feat/`, `fix/`, `docs/` o `chore/`.
2. Hacer los cambios en `apps/<modelo>/src/`. Si el cambio aplica a los dos modelos, replicarlo en ambos.
3. Correr `npm run lint` y probar en un proyecto de Apps Script **de prueba** con `clasp push` (ver [docs/despliegue.md](docs/despliegue.md)).
4. Abrir un Pull Request contra `main` completando la plantilla.

## Convenciones

- **Commits:** en español y en imperativo, con un prefijo de tipo. Por ejemplo, `fix(servicios): corrige eliminación de opciones en calendario`.
- **Archivos de servidor:** van en `src/server/`. En Apps Script el nombre del archivo no afecta, porque todas las funciones son globales. Por eso hay que **evitar nombres de función repetidos entre archivos**: la última definición pisa a las anteriores.
- **Archivos HTML:** van en la raíz de `src/` y su nombre debe coincidir exactamente con el que se usa en `include()` o `createHtmlOutputFromFile()`.
- **Formularios:** si se agrega o se reordena uno, hay que actualizar `crearPaquete()`, `configurarHojas()` y las constantes `indicePregunta*` (ver [docs/arquitectura.md](docs/arquitectura.md#consideraciones)).

# Despliegue

Cada modelo (`apps/productor-bienes` y `apps/prestador-servicios`) es un proyecto de Apps Script independiente.

## Opción A: con clasp (recomendada)

[clasp](https://github.com/google/clasp) es la CLI oficial de Google para Apps Script. Ya viene como dependencia de desarrollo del repo.

**Requisitos:** Node.js 20 o superior y la [API de Apps Script habilitada](https://script.google.com/home/usersettings) en tu cuenta.

```bash
npm install
npm run login            # abre el navegador para autorizar clasp
```

Vincular cada modelo con su proyecto de Apps Script:

```bash
cd apps/productor-bienes
cp .clasp.json.example .clasp.json
# editar .clasp.json y poner el scriptId
# (Apps Script → Configuración del proyecto → ID de la secuencia de comandos)
```

Subir los cambios:

```bash
npm run push:bienes      # o: npm run push:servicios
```

`.clasp.json` está en `.gitignore`, así que cada persona puede apuntar a su propio proyecto (por ejemplo, uno de pruebas y otro de producción).

> **Primera vez con un proyecto ya existente:** conviene hacer `npm run pull:bienes` en una rama aparte y comparar con `git diff` antes del primer `push`, para confirmar que el repo y el proyecto real coinciden.

## Opción B: manual

1. Crear un proyecto en [script.google.com](https://script.google.com).
2. Por cada `.js` de `src/server/`, crear un archivo de secuencia de comandos (`.gs`) y pegar su contenido. El nombre del archivo da igual.
3. Por cada `.html` de `src/`, crear un archivo HTML **con el mismo nombre** (`Main`, `PaginaEspera`, `estilos`, `javascript`, ...).
4. En *Configuración del proyecto*, activar "Mostrar el archivo de manifiesto" y reemplazar `appsscript.json` por el del repo.

## Publicar la Web App

*Implementar → Nueva implementación → Aplicación web*:

| Opción | Valor |
|---|---|
| Ejecutar como | Usuario que accede a la aplicación web |
| Quién tiene acceso | Cualquier usuario con cuenta de Google |

Los mismos valores están en el bloque `webapp` de `appsscript.json`.

## Reinstalar desde cero (desarrollo)

Desde la Web App, la opción de reinicio llama a `limpiezaParaPagina()`. Esa función borra las *User Properties*, elimina los triggers y manda a la papelera la carpeta "Portal Gestión".

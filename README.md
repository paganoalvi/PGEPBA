<div align="center">

# Portal de Gestión de Emprendimientos

**Herramienta gratuita de gestión para emprendedores de la Provincia de Buenos Aires,<br>construida sobre Google Workspace.**

[![Lint](https://github.com/paganoalvi/PGEPBA/actions/workflows/lint.yml/badge.svg)](https://github.com/paganoalvi/PGEPBA/actions/workflows/lint.yml)
[![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-V8-4285F4?logo=google&logoColor=white)](https://developers.google.com/apps-script)
[![clasp](https://img.shields.io/badge/deploy-clasp-34A853)](https://github.com/google/clasp)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-yellow.svg)](LICENSE)

[Portal de usuarios](https://sites.google.com/view/portalgestion/inicio) · [Arquitectura](docs/arquitectura.md) · [Despliegue](docs/despliegue.md) · [Permisos](docs/permisos.md)

</div>

---

## ¿Qué es?

El portal le da al emprendedor un **conjunto de formularios prediseñados** para registrar la operación diaria de su negocio (compras, ventas, producción, servicios, costos y personal) y un **tablero web** donde ve los resultados: stock, rentabilidad y punto de equilibrio.

Todo funciona dentro de la cuenta de Google del propio usuario. Al ingresar por primera vez, el sistema crea en su Drive los formularios, las hojas de cálculo y las automatizaciones que necesita. No hay servidores propios ni datos centralizados.

## Características

- 📋 **Instalación en un clic:** crea carpetas, formularios y hojas en el Drive del usuario.
- 🔗 **Formularios conectados:** un cliente, proveedor o artículo nuevo aparece automáticamente como opción en los formularios de operación.
- 📦 **Stock y recetas:** las compras y la producción actualizan el inventario de materias primas y de productos terminados.
- 📈 **Punto de equilibrio multiproducto,** con fórmulas instaladas en la hoja y gráficos en el tablero.
- 🗓️ **Cierre mensual automático,** con histórico en "Cuentas Mensuales" y aviso por correo.
- 📅 **Agenda en Google Calendar** de las prestaciones (modelo de servicios).

## Modelos de emprendimiento

| Modelo | Para quién | Código |
|---|---|---|
| **Productor de bienes** | Emprendedores que fabrican y venden sus propios productos | [`apps/productor-bienes`](apps/productor-bienes) |
| **Prestador de servicios** | Emprendedores que venden servicios | [`apps/prestador-servicios`](apps/prestador-servicios) |

## Arquitectura en 30 segundos

```mermaid
flowchart LR
    U([Emprendedor]) --> W[Web App<br/>HtmlService]
    W -- primer ingreso --> I[Instalación<br/>triggers encadenados]
    I --> F[Google Forms]
    I --> S[(Google Sheets<br/>Resultados)]
    F -- respuestas --> S
    S -- onFormSubmit --> N[nexoTrigger]
    N --> F
    N --> S
    W -- tablero --> S
```

Explicación completa en [docs/arquitectura.md](docs/arquitectura.md).

## Inicio rápido (desarrollo)

```bash
git clone git@github.com:paganoalvi/PGEPBA.git
cd PGEPBA
npm install
npm run login                                  # autoriza clasp con tu cuenta de Google

cp apps/productor-bienes/.clasp.json.example apps/productor-bienes/.clasp.json
# completar el scriptId del proyecto de Apps Script

npm run lint
npm run push:bienes                            # o push:servicios
```

Las instrucciones paso a paso (incluida la instalación manual sin clasp) están en [docs/despliegue.md](docs/despliegue.md).

## Estructura del repositorio

```
.
├── apps/
│   ├── productor-bienes/
│   │   └── src/                 # proyecto Apps Script (appsscript.json, *.html, server/)
│   └── prestador-servicios/
│       └── src/
├── docs/
│   ├── arquitectura.md
│   ├── despliegue.md
│   ├── permisos.md
│   └── politicas/               # documentación del sistema y justificación de permisos (PDF)
├── .github/                     # CI y plantillas de issues y PR
├── eslint.config.mjs
└── package.json
```

## Stack

**Google Apps Script** (V8) · **HtmlService** · **Google Forms / Sheets / Drive / Calendar / Gmail** · **Google Charts** · **SweetAlert2** · **clasp** · **ESLint** · **GitHub Actions**

## Contribuir

Ver [CONTRIBUTING.md](CONTRIBUTING.md). Los cambios se registran en [CHANGELOG.md](CHANGELOG.md).

## Contacto

📧 portalgestionpba@gmail.com

## Licencia

[MIT](LICENSE)

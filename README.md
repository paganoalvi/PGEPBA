<div align="center">

# Portal de Gestión de Emprendimientos

**Herramienta gratuita de gestión para emprendedores de la Provincia de Buenos Aires,<br>construida sobre Google Workspace.**

[![Lint](https://github.com/paganoalvi/PGEPBA/actions/workflows/lint.yml/badge.svg)](https://github.com/paganoalvi/PGEPBA/actions/workflows/lint.yml)
[![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-V8-4285F4?logo=google&logoColor=white)](https://developers.google.com/apps-script)
[![clasp](https://img.shields.io/badge/deploy-clasp-34A853)](https://github.com/google/clasp)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-yellow.svg)](LICENSE)

[Portal de usuarios](https://sites.google.com/view/portalgestion/inicio) · [Versión mobile 📱](#-lo-que-se-viene-versión-mobile) · [Arquitectura](docs/arquitectura.md) · [Despliegue](docs/despliegue.md) · [Permisos](docs/permisos.md)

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

---

## 📱 Lo que se viene: versión mobile

Estamos desarrollando la **nueva versión del portal como app para Android**. Mantiene la identidad visual y la lógica de negocio, pero deja atrás las limitaciones de Google Forms y Sheets.

<div align="center">

[![Descargar APK de prueba](https://img.shields.io/badge/Descargar-APK%20de%20prueba-c44384?style=for-the-badge&logo=android&logoColor=white)](https://drive.google.com/drive/folders/1ViRw0z5d4KDwoDuKwh_sy7y8LsGgKHmn?usp=sharing)

<img src="docs/img/mobile/bienvenida.png" width="200" alt="Pantalla de bienvenida">&nbsp;
<img src="docs/img/mobile/inicio.png" width="200" alt="Inicio con el resultado del mes y el punto de equilibrio">&nbsp;
<img src="docs/img/mobile/registrar-venta.png" width="200" alt="Formulario de nueva venta">&nbsp;
<img src="docs/img/mobile/punto-equilibrio.png" width="200" alt="Detalle del punto de equilibrio">

</div>

| Hoy (Apps Script) | Versión mobile |
|---|---|
| Instalación de ~3 minutos con triggers encadenados | Tu espacio se crea al instante |
| Google Forms genéricos | Formularios propios que validan en el momento (stock disponible, insumos de la receta) |
| Resultados que tardan en actualizarse en Sheets | Stock, costos y punto de equilibrio recalculados al instante |
| Requiere conexión | Funciona sin conexión |
| Hoja de Resultados compartida por enlace | Exportación a Excel bajo demanda, compatible con Google Sheets |

**Cómo probarla:** descargá `app-debug.apk` desde el enlace, abrila en un celular Android y aceptá instalar apps de origen desconocido. Después tocá **"Explorar con datos de ejemplo"** para recorrerla con un emprendimiento ficticio que tiene 6 meses de historia.

> Es un **prototipo de demostración**: el ingreso es simulado y los datos se guardan solo en el celular. Por ahora incluye el modelo *Productor de bienes*. Construido con Angular, Ionic y Capacitor.

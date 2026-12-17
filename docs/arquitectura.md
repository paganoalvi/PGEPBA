# Arquitectura

El portal es una **Web App de Google Apps Script** que se ejecuta con la cuenta del usuario que la abre (`executeAs: USER_ACCESSING`). Todo lo que crea (carpetas, formularios y hojas de cálculo) queda en el Google Drive del propio emprendedor. No hay base de datos ni servidor externo.

## Componentes

| Capa | Tecnología | Archivos |
|---|---|---|
| Interfaz web | HtmlService (HTML + CSS + JS), Google Charts, SweetAlert2 | `src/*.html` |
| Lógica de servidor | Apps Script V8 | `src/server/**/*.js` |
| Captura de datos | Google Forms | `src/server/paquete_forms/` |
| Almacenamiento | Google Sheets ("Resultados" y "Cuentas Mensuales") | se generan en tiempo de ejecución |
| Estado del usuario | `PropertiesService.getUserProperties()` | URLs e IDs de cada recurso creado |

## Instalación inicial (primer ingreso)

Los formularios y las hojas tardan en crearse y Apps Script limita el tiempo de ejecución. Por eso la instalación se reparte en varios **triggers temporales encadenados**:

```mermaid
sequenceDiagram
    actor U as Emprendedor
    participant W as doGet()
    participant T as Triggers temporales
    participant G as Google Drive / Forms / Sheets

    U->>W: Abre la Web App
    W->>W: pedirPermisos() (pantalla de consentimiento OAuth)
    W->>T: trigger +1 min → creacionCompleta
    W-->>U: PaginaEspera.html
    T->>G: crearPaquete(): carpetas, formularios y hojas
    T->>T: trigger +1 min → configurarHojas
    T->>G: nombra pestañas, fórmulas de punto de equilibrio y protecciones
    T->>G: crearTriggers(): onFormSubmit → nexoTrigger
    T->>T: paqueteActivado = true · trigger +1 min → pintarHoja
    U->>W: Vuelve a abrir la Web App
    W-->>U: Main.html con los enlaces y el tablero
```

Estructura que queda en el Drive del usuario:

```
Portal Gestión/
├── Gestion/       # todos los Google Forms
└── Resultados/
    ├── Resultados          # una pestaña por formulario + Stock, Punto Eq, etc.
    └── Cuentas Mensuales   # cierre histórico mes a mes
```

## Flujo de datos durante el uso

```mermaid
flowchart LR
    F[Google Forms] -->|respuesta| S[(Hoja Resultados)]
    S -->|onFormSubmit| N[nexoTrigger]
    N -->|según la pestaña| H{handler t*}
    H -->|agrega opciones| F
    H -->|actualiza| ST[Stock / Recetas / Punto Eq]
    M[Main.html] -->|google.script.run| SV[Funciones de servidor]
    M -->|consulta gviz| S
```

- **`nexoTrigger(e)`** es el único trigger `onFormSubmit`. Mira el nombre de la pestaña donde cayó la respuesta y la deriva al handler que corresponde (`tCompras`, `tCliente`, `tProveedor`, etc.).
- Los **formularios secundarios** (clientes, proveedores, empleados y artículos) agregan opciones a las listas desplegables de los **formularios primarios**. Por ejemplo, un cliente nuevo aparece como opción en el formulario de Ventas.
- El **tablero** (`javascriptGraficos.html`) lee la hoja de Resultados con la API de visualización (`/gviz/tq`). Para eso la hoja se comparte como *cualquiera con el enlace puede ver*. Ver [Consideraciones](#consideraciones).
- Al cambiar de mes, `cambioMes()` copia la pestaña *Punto Eq* a "Cuentas Mensuales" y avisa al usuario por correo.

## Organización del código (por modelo)

```
src/
├── appsscript.json            # manifiesto: zona horaria, runtime V8, configuración de la web app
├── Main.html                  # panel principal (incluye los demás .html con include())
├── PaginaEspera.html          # se muestra mientras corre la instalación
├── estilos.html               # CSS
├── javascript*.html           # JS del cliente (general, recetas, gráficos, selects)
└── server/
    ├── sitioCompleto.js       # doGet(), include(), instalación y limpieza
    ├── assets/                # triggers, prellenado, informes y utilidades
    └── paquete_forms/
        ├── crearPaqueteForms.js   # crearPaquete(), configurarHojas(), pintarHoja()
        ├── primarios/             # formularios de operación (compras, ventas, ...)
        └── secundarios/           # formularios maestros (clientes, proveedores, ...)
```

> Los archivos `.html` deben estar en la raíz de `src/`. `clasp` usa la ruta como nombre del archivo en Apps Script, y `HtmlService.createHtmlOutputFromFile("Main")` e `include('javascript')` buscan exactamente ese nombre.

## Consideraciones

- **Orden de las pestañas.** `configurarHojas()` renombra las pestañas de "Resultados" según su posición, y esa posición depende del orden del arreglo `formularios` en `crearPaquete()`. Si se agrega o se reordena un formulario, hay que actualizar los dos lugares.
- **Índices de preguntas.** Los handlers acceden a las preguntas por posición (constantes `indicePregunta*` en `crearPaqueteForms.js`). Si se modifica la estructura de un formulario, hay que revisar esas constantes.
- **Visibilidad de la hoja de Resultados.** Se comparte con `ANYONE_WITH_LINK` (solo lectura) para que funcionen las consultas `gviz` del tablero. El enlace no se publica, pero cualquiera que lo tenga puede leer los datos.

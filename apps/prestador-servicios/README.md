# Prestador de servicios

Modelo para emprendedores que **venden servicios**. Registra los servicios que ofrece, las contrataciones, las prestaciones realizadas, los cobros, las compras de insumos y herramientas, los costos fijos y el pago de sueldos. Agenda las prestaciones en Google Calendar y calcula el **punto de equilibrio**.

## Formularios

| Tipo | Formulario | Hoja de destino |
|---|---|---|
| Primario | Mis servicios | Mis servicios |
| Primario | Contratación de servicio | Contratación |
| Primario | Prestación de servicio | Prestación de servicio |
| Primario | Cobro | Cobros |
| Primario | Compras | Compras |
| Primario | Costos fijos | Costos fijos |
| Secundario | Artículos | Articulo |
| Secundario | Clientes | Clientes |
| Secundario | Proveedores | Proveedor |
| Secundario | Proveedores de costo fijo | Proveedor Costo fijo |
| Secundario | Empleados | Empleados |
| Secundario | Calendarización | Calendarizacion |
| Secundario | Eliminación de servicio | Servicios Eliminados |
| Secundario | Eliminación de empleado | Empleados Eliminados |

Pestañas adicionales que se calculan: **Stock**, **Punto Eq** y **Pago de Sueldos**.

## Desarrollo

```bash
cp .clasp.json.example .clasp.json   # completar scriptId
npm run push:servicios               # desde la raíz del repo
```

Más detalle en [docs/arquitectura.md](../../docs/arquitectura.md) y en [docs/despliegue.md](../../docs/despliegue.md).

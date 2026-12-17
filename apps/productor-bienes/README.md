# Productor de bienes

Modelo para emprendedores que **fabrican sus propios productos** y los venden. Registra compras de insumos, recetas de producción, stock de materias primas y productos terminados, ventas y costos fijos, y calcula el **punto de equilibrio** multiproducto.

## Formularios

| Tipo | Formulario | Hoja de destino |
|---|---|---|
| Primario | Compras | Compras |
| Primario | Producción | Producción |
| Primario | Ventas | Ventas |
| Primario | Costos fijos | Costos fijos |
| Secundario | Artículos | Articulo |
| Secundario | Clientes | Clientes |
| Secundario | Proveedores | Proveedor |
| Secundario | Proveedores de costo fijo | Proveedor Costo fijo |
| Secundario | Empleados | Empleados |

Pestañas adicionales que se calculan: **Stock**, **Recetas** y **Punto Eq**.

## Desarrollo

```bash
cp .clasp.json.example .clasp.json   # completar scriptId
npm run push:bienes                  # desde la raíz del repo
```

Más detalle en [docs/arquitectura.md](../../docs/arquitectura.md) y en [docs/despliegue.md](../../docs/despliegue.md).

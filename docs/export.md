# Exportar el diagrama

Con permiso de lectura puedes exportar el tablero actual, incluidos los cambios sin guardar. Si has editado el texto YAML, pulsa **Aplicar YAML** antes de exportar para incluirlo.

## Descargar {#download}

1. Abre el proyecto y pulsa **Exportar**.
2. Elige el formato.

| Opción | Úsala para |
| --- | --- |
| Exportar YAML | Copia completa que puedes volver a importar |
| Descargar SVG | Documentos e impresión, sin perder nitidez |
| Descargar PNG | Presentaciones y mensajes |

El archivo lleva el nombre del proyecto. SVG y PNG incluyen una marca discreta de Sugar.

![Menú Exportar con las opciones YAML, SVG y PNG](/images/es/export.png)

## Qué contiene el YAML {#yaml}

Incluye bloques, notas, posiciones, conexiones y las direcciones de las imágenes. **No incluye los archivos de imagen, los esquemas KiCad, el historial ni los miembros.** Para descargar todo lo tuyo, usa la [copia de datos](./data.md).

La [firma de los textos](./annotations.md#author) queda fuera de PNG y SVG. El YAML exportado omite los identificadores de autor. Si necesitas que un crédito aparezca en la imagen, escríbelo en el contenido del texto.

## Si el resultado es distinto {#checks}

- **La exportación no coincide con lo que ven otras personas.** Tienes cambios sin guardar.
- **Falta una imagen externa en SVG o PNG.** El sitio de origen puede impedir su copia. Súbela a tu galería.
- **La imagen no se ve al importar en otra instalación.** Las direcciones `/api/images/…` solo funcionan en la instalación de origen.

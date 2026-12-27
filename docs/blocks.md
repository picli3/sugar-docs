# Crear bloques y categorías

Necesitas una cuenta **dev** o **Admin**. Lo que crees con una cuenta **dev** queda en tu biblioteca personal.

## Crear una categoría {#categories}

1. En **Biblioteca**, pulsa **Administrar categorías**.
2. Escribe el nombre.
3. Deja **Categoría principal** para el primer nivel, o elige una existente para crear una subcategoría.
4. Elige un icono. Es obligatorio en el primer nivel. Una subcategoría puede heredarlo.
5. Pulsa **Crear**.

## Crear un bloque {#create}

1. Pulsa **Nuevo bloque**.
2. En **Ficha**, completa **Nombre** y **Función**, y elige una **Categoría**. Los tres son obligatorios.
3. En **Puertos**, revisa el voltaje y los protocolos. Para añadir o quitar puertos, usa la pestaña **YAML**. Consulta la [referencia de puertos](./ports.md).
4. En **Adjuntos**, añade si quieres una imagen, enlaces o un [esquema KiCad](./kicad.md).
5. Escribe un resumen y pulsa **Guardar revisión**. El bloque pasa a ser v1.

Cada guardado posterior crea otra versión.

![Formulario de bloque nuevo con nombre, función y categoría](/images/es/blocks.png)

## Partir de un bloque existente {#copy}

Abre el bloque y pulsa **Crear copia personal**. Revisa la copia y guárdala. Es la forma de adaptar un bloque del catálogo compartido sin cambiar el original.

## Si el resultado es distinto {#checks}

- **«El bloque requiere name y function».** Completa **Nombre** y **Función**.
- **«Selecciona una categoría antes de guardar este bloque».** Elige una de la lista. Si no hay ninguna adecuada, créala.
- **«Revisa los puertos en el YAML del bloque».** Hay un error en la lista `ports`. Corrígelo en la pestaña **YAML**.

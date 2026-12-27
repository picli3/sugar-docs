# Seleccionar y organizar bloques

Necesitas permiso de edición. Usa **⌘** en lugar de **Ctrl** en Mac.

## Seleccionar varios {#select}

- **Shift + clic** añade o quita un bloque de la selección.
- **Shift + arrastrar** selecciona un área.
- **Ctrl + A** selecciona todo y **Esc** deselecciona.

Las flechas mueven la selección 5 px. Con **Shift**, 20 px.

## Agrupar y bloquear {#group}

1. Selecciona dos o más bloques.
2. Pulsa **Ctrl + G** para agruparlos. Desde ese momento se mueven juntos.
3. Pulsa **L** para bloquear su posición. Un bloque bloqueado se puede editar, pero no se mueve.
4. Para deshacerlo, usa los botones **Desbloquear** y **Desagrupar** del tablero.

El grupo y el bloqueo se guardan con el proyecto.

![Dos bloques agrupados y bloqueados, con los botones Desagrupar y Desbloquear](/images/es/selection.png)

## Copiar, alinear y deshacer {#arrange}

| Acción | Atajo |
| --- | --- |
| Duplicar | **Ctrl + D** |
| Copiar, cortar, pegar | **Ctrl + C**, **X**, **V** |
| Alinear al borde | **Alt + flechas** |
| Centrar en X o en Y | **Alt + Shift + ←** o **↑** |
| Distribuir (tres o más) | **Shift + H** o **Shift + V** |
| Deshacer y rehacer | **Ctrl + Z** y **Ctrl + Shift + Z** |
| Eliminar | **Supr** o **Retroceso** |

Al duplicar un solo bloque se crea una copia sin cables. Si duplicas varios, se copian también los cables que los unen. Al eliminar un bloque desaparecen sus conexiones.

## Si el resultado es distinto {#checks}

- **El bloque no se mueve.** Busca el candado en su cabecera y pulsa **Desbloquear**.
- **Deshacer no recupera un cambio antiguo.** El historial de edición dura mientras el proyecto está abierto. Para volver a algo ya guardado, [restaura una revisión](./restore.md).
- **No se puede pegar.** El resultado superaría 500 bloques o 2000 conexiones.

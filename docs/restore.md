# Restaurar una revisión

Restaurar crea una revisión nueva con el contenido antiguo. Las intermedias no se borran. Necesitas permiso de edición.

## Volver a una versión anterior {#restore}

1. Guarda tus cambios actuales. Si hay YAML sin aplicar, cópialo primero en otro archivo. **Exportar YAML** solo incluye el diagrama aplicado.
2. En **Historial**, [compara](./revisions.md) la versión actual con la que quieres recuperar.
3. Pulsa **Restaurar** en esa versión. **La acción se aplica en el servidor al momento y no pide confirmación.**
4. Comprueba que el número de versión ha subido. Por ejemplo, restaurar v1 desde v5 crea v6.

No hace falta guardar después. Las demás personas ya verán el contenido restaurado.

## Deshacer la restauración {#undo}

Restaura la versión que era la actual. En el ejemplo, v5. Se creará v7 con su contenido.

## Si el resultado es distinto {#checks}

- **No aparece «Restaurar».** Es la versión actual o tienes acceso de lectura.
- **«El proyecto cambió».** Alguien guardó antes que tú. Vuelve a abrir el proyecto y revisa la nueva versión.
- **La visibilidad y los miembros no cambian.** Las revisiones solo contienen el diagrama.

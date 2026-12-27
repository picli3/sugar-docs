# Revisión técnica de D01–D03

Referencia de Sugar [975ec5f](https://github.com/picli3/sugar/commit/975ec5fe9ef4336036bd45e7788c4b434895ca70). Se usó una copia aislada de la interfaz con respuestas simuladas de la API, permisos calculados con projectPermissions y un proyecto ficticio. No se probaron sesiones reales, persistencia ni el envío de invitaciones.

| Perfil | Recorrido observado en Chrome |
| --- | --- |
| Visitante | Enlace público, diagrama compartido y descarga YAML visible |
| Lector con cuenta view | Listado y tablero con exportación y voltajes, sin herramientas de edición |
| Editor dev, inglés | Abrir proyecto, quitar POWER, consultar Missing level, seguir Y hasta VCC y reconectar |
| Propietario dev, español | Mismo recorrido con Falta un nivel y Recorrido hasta la fuente |

Se cargó el YAML como contenido del proyecto simulado. La importación desde el selector de archivos se revisó en el código. El validador real de la API aceptó los tres estados en memoria. El grafo devolvió 3,3 V → nivel desconocido → 3,3 V. La conexión GPIO pasó de resolved a incomplete y volvió a resolved. El recorrido recuperó DC · OUT.

## Sitio

Node 22, instalación limpia con npm ci, auditoría sin alertas, prueba del inventario y compilación correctas. Chrome a 390, 820 y 1440 px en ambos idiomas pasó las seis combinaciones de navegación lateral, recarga directa, enlace YAML, búsqueda por GPIO con Ctrl+K y cambio de idioma en la misma página. Se simuló entrada táctil en los dos anchos menores. Ver comandos en el [README](../README.md).

## Pendiente

- D01 queda como inventario inicial. Contrastar cada recorrido restante con sus perfiles al redactar las guías.
- D03 queda pendiente de revisión editorial del propietario. Revisar el orden de los pasos, las etiquetas y la utilidad del ejemplo antes de extender el formato a D04–D11.

# Comparar revisiones

Cada guardado crea una revisión con su autor, fecha y resumen. Cualquiera con acceso de lectura al proyecto puede consultarlas.

## Ver el historial {#history}

1. Abre el proyecto y la pestaña **Historial**, o pulsa **H**.
2. Busca la versión por su número o su resumen. Usa **Cargar más revisiones** si no aparece.

## Comparar dos versiones {#compare}

1. En **Comparar**, elige la versión inicial en la primera lista y la final en la segunda.
2. Pulsa **Comparar**.
3. Lee el resultado: las líneas con `-` estaban en la inicial y las líneas con `+` están en la final.

Mover un bloque cambia `position`. Editar un cable cambia `edges`. La comparación usa el YAML guardado y no incluye tus cambios pendientes.

![Comparación entre v1 y v2 con las líneas de posición modificadas](/images/es/revisions.png)

## Si el resultado es distinto {#checks}

- **No hay diferencias.** Comprueba que has elegido dos números distintos.
- **La comparación es demasiado grande.** El propietario puede comparar los archivos del [ZIP de sus datos](./data.md#export). Si eres colaborador, pídele solo esas dos revisiones.
- **El autor aparece como «Usuario de Sugar».** Esa persona no ha elegido un [nombre público](./profile.md).

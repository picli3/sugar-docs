# Guardar, borradores y conflictos

El borrador queda en tu navegador. Si solicitas un [análisis de IA](./ai.md#request), quienes tienen acceso al historial pueden consultar también los cambios del tablero incluidos en ese análisis.

| Lugar | Qué contiene | Quién lo ve |
| --- | --- | --- |
| Pestaña YAML | Texto que aún no has aplicado | Tú, mientras el proyecto está abierto |
| Borrador del navegador | Cambios del tablero o texto YAML sin aplicar, hasta 7 días | Tú, en ese navegador |
| Servidor | Revisiones guardadas | Quienes tienen acceso al proyecto |

## Aplicar y guardar {#save}

1. Si has editado la pestaña **YAML**, pulsa **Aplicar YAML**. El tablero se actualiza, pero aún no está guardado.
2. Pulsa la nube y elige **Guardar revisión**, o usa **Ctrl + S** para guardar directamente.
3. Espera a **Proyecto guardado**.

## Recuperar un borrador {#recover}

Al volver a abrir el proyecto, elige **Recuperar cambios** o **Descartar**. Si recuperas texto pendiente, revisa la pestaña **YAML** y pulsa **Aplicar YAML** antes de guardar.

El borrador se elimina al guardar, descartar, salir de la cuenta o cerrarla. Se conserva si la sesión caduca. No se copia a otros navegadores ni dispositivos.

![Aviso de cambios sin guardar con los botones Recuperar cambios y Descartar](/images/es/drafts.png)

## Resolver un conflicto {#conflict}

Si otra persona guarda mientras editas, tu guardado se detiene y puedes elegir:

- **Guardar mi versión como nueva revisión** convierte la tuya en la actual. La otra queda en **Historial**. Sugar no combina ambas.
- **Descargar mi versión (YAML)** te permite comparar antes de decidir.
- **Descartar mis cambios y cargar la del servidor** elimina los tuyos.

Si las dos versiones tienen cambios útiles, descarga la tuya, carga la del servidor y repite a mano lo que falte.

## Si el resultado es distinto {#checks}

- **«Aplica los cambios del YAML antes de guardar».** Pulsa **Aplicar YAML**, corrige el error si aparece y vuelve a guardar.
- **No aparece el borrador.** Han pasado más de 7 días, saliste de la cuenta o usas otro navegador.
- **No se pudo guardar.** Mantén la página abierta. Copia el YAML pendiente en un archivo aparte. **Exportar YAML** solo descarga el diagrama aplicado.

# Adjuntar esquemas KiCad

Un bloque de tu biblioteca puede llevar un esquema `.kicad_sch` de hasta 1 MB. Necesitas permiso para editar el bloque.

## Adjuntar {#attach}

1. En **Biblioteca**, abre el bloque y la pestaña **Adjuntos**.
2. En **Esquema KiCad**, elige el archivo. Verás **Archivo pendiente de guardar**.
3. Pulsa **Guardar revisión**. Se crea una versión nueva del bloque y Sugar vuelve a **Ficha**.
4. Abre otra vez **Adjuntos** y comprueba que aparece **Descargar esquema KiCad**.

Para sustituirlo, elige otro archivo y guarda. Para retirarlo, pulsa **Quitar esquema** y guarda.

![Pestaña Adjuntos con el enlace para descargar el esquema](/images/es/kicad.png)

## Descargar desde un proyecto {#download}

Los bloques con esquema muestran un icono de descarga en la cabecera. Funciona también para quien tiene acceso de lectura o abre el proyecto con un enlace.

Un proyecto creado antes de adjuntar el esquema no lo recibe solo. [Actualiza el bloque](./versions.md#update) para incluirlo.

## Si el resultado es distinto {#checks}

- **«El archivo no tiene formato de esquema KiCad».** Sube el archivo `.kicad_sch`, no el proyecto `.kicad_pro` ni un ZIP. Ábrelo y guárdalo antes en una versión reciente de KiCad.
- **Desapareció el archivo pendiente.** Cambiaste de bloque antes de guardar. Vuelve a elegirlo.
- **El esquema no dibuja el diagrama.** Sugar lo guarda como adjunto. No importa sus componentes ni conexiones.

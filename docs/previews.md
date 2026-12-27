# Miniaturas y avisos de actualización

En la vista **Mosaico**, cada tarjeta muestra una miniatura de la última revisión guardada, su versión, la fecha y si es pública o privada.

## Interpretar la miniatura {#thumbnail}

La miniatura se carga cuando la tarjeta entra en pantalla. Refleja lo guardado, no los cambios que tengas abiertos. Si no se puede generar, aparece una carpeta. El proyecto se abre igual.

## Revisar bloques desactualizados {#updates}

**1 bloque desactualizado** indica que la biblioteca tiene una versión más reciente que la usada en el proyecto. El proyecto sigue funcionando con su copia.

1. Abre el proyecto y busca el icono de flecha en la cabecera del bloque.
2. Selecciona el bloque. En **Propiedades**, compara **Versión** con la que ofrece el botón **Actualizar a la versión N**.
3. Actualiza solo si quieres ese cambio en este proyecto. Consulta [instancia y definición](./versions.md).
4. Guarda la revisión. El aviso desaparece de la tarjeta cuando no quedan bloques pendientes.

Para actualizar necesitas permiso de edición. Un lector ve el aviso, pero no el botón.

![Tarjeta de proyecto con miniatura y el aviso de un bloque desactualizado](/images/es/previews.png)

## Si el resultado es distinto {#checks}

- **La miniatura no incluye un cambio.** Guarda el proyecto y vuelve a **Proyectos**.
- **No aparece el aviso.** Solo se comparan los bloques añadidos desde una biblioteca a la que tienes acceso.

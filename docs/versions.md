# Instancia y definición

La **definición** es el bloque de la biblioteca. La **instancia** es la copia que hay en un proyecto, con el número de versión del que partió. Cambiar una no cambia la otra.

## Ejemplo con dos proyectos {#example}

1. Crea un bloque **Sensor demo** en tu biblioteca y guárdalo como v1.
2. Añádelo a dos proyectos, **A** y **B**, y guarda ambos.
3. En la biblioteca, cambia el **Modelo** y guarda. La definición pasa a v2.
4. Vuelve a **Proyectos**. Los dos muestran **1 bloque desactualizado** y conservan el modelo anterior.
5. Actualiza solo **A** con los pasos siguientes.

| | Biblioteca | Proyecto A | Proyecto B |
| --- | --- | --- | --- |
| Antes | v2 | v1 | v1 |
| Después | v2 | v2 | v1 |

## Actualizar una instancia {#update}

1. Abre el proyecto y selecciona el bloque.
2. En **Propiedades**, pulsa **Actualizar a la versión N**.
3. Revisa los valores y **Voltajes**, y guarda.

**La actualización reemplaza toda la definición de esa instancia.** Si habías cambiado el nombre, los puertos o las notas en el proyecto, anótalos antes. Las conexiones se conservan si sus puertos mantienen el mismo `id`.

![Bloque desactualizado con el botón para actualizar su versión](/images/es/versions.png)

## Versiones de la biblioteca {#library}

En la pestaña **Versiones** puedes ver, comparar y restaurar. Restaurar v1 crea una versión nueva con ese contenido.

## Si el resultado es distinto {#checks}

- **La actualización se rechaza.** La versión nueva quitó un puerto conectado o cambió su voltaje. Quita el cable afectado, actualiza y vuelve a conectar.
- **Al restaurar se pide una categoría.** La que usaba esa versión ya no está activa. Elige otra.
- **No aparece el botón.** La instancia ya usa la última versión o no procede de una biblioteca que puedas ver.

# Tu primer proyecto

Necesitas una cuenta **dev** o **Admin**. Los proyectos nuevos son privados.

## Crear desde una plantilla {#template}

1. En **Proyectos**, pulsa **Nuevo proyecto**.
2. Escribe el nombre y elige una **Plantilla**.
3. Pulsa **Crear**. Se abre el tablero.

| Plantilla | Contenido |
| --- | --- |
| Proyecto vacío | Tablero sin bloques |
| Nodo de sensores | Bloques de ejemplo conectados |
| Fuente de alimentación | Bloques de ejemplo conectados |

Las plantillas copian sus bloques en tu proyecto. No añaden nada a tu biblioteca.

![Formulario de proyecto nuevo con la plantilla Nodo de sensores](/images/es/start.png)

## Importar un YAML {#import}

[Descargar battery.yaml](/battery.yaml)

1. En **Proyectos**, pulsa **Importar YAML** y elige el archivo.
2. Sugar lo valida, crea un proyecto y lo abre. Con este ejemplo verás **Battery 6 V** y tres bloques.

Cada importación crea un proyecto nuevo. No reemplaza otro con el mismo nombre.

## Guardar y volver a abrir {#save}

1. Mueve un bloque. La nube junto al nombre indica **Cambios sin guardar**.
2. Pulsa la nube para abrir el formulario de guardado.
3. Añade un resumen si quieres y pulsa **Guardar revisión**. Para guardar directamente sin abrir el formulario, usa **Ctrl + S** (**⌘ + S** en Mac).
4. Comprueba que la nube indica **Proyecto guardado** y que el número de versión ha subido.
5. Pulsa **Proyectos** en la barra superior y abre el proyecto otra vez.

## Si el resultado es distinto {#checks}

- **No aparece «Nuevo proyecto».** Tu cuenta tiene el rol **view**, que solo permite leer. Pide al administrador que lo cambie.
- **«El proyecto requiere name, nodes y edges».** El archivo no es un proyecto completo. Puede ser un bloque o un fragmento. Consulta la [estructura YAML](./yaml.md).
- **Voltaje fuera de rango o niveles incompatibles al importar.** Sugar rechaza el archivo entero. Corrige la conexión que indica el mensaje y vuelve a importar.

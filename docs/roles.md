# Permisos de cuenta y de proyecto

Lo que puedes hacer depende de dos cosas: el rol de tu cuenta, que asigna un administrador, y tu permiso en cada proyecto.

## Rol de la cuenta {#account}

| Rol | Permite |
| --- | --- |
| view | Leer los proyectos a los que tiene acceso y el catálogo |
| dev | Además, crear proyectos, bloques, categorías e imágenes propios |
| Admin | Además, administrar cuentas, el catálogo compartido y todos los proyectos |

## Permiso en el proyecto {#project}

| Acción | Visitante con enlace | Lector | Editor | Propietario |
| --- | --- | --- | --- | --- |
| Ver el diagrama y sus voltajes | Sí | Sí | Sí | Sí |
| Descargar YAML | Sí | Sí | Sí | Sí |
| Exportar SVG y PNG | No | Sí | Sí | Sí |
| Ver historial y análisis de IA | No | Sí | Sí | Sí |
| Editar, guardar y restaurar | No | No | Sí | Sí |
| Solicitar análisis de IA | No | No | Sí | Sí |
| Gestionar miembros, visibilidad y enlaces | No | No | No | Sí |

El propietario es quien creó el proyecto. **Admin** tiene los mismos permisos en todos.

En un proyecto **público**, cualquier cuenta de la instalación actúa como lector aunque no sea miembro. Podrá ver también el historial.

## Si el resultado es distinto {#checks}

- **Una cuenta «view» no puede ser editora.** Es una limitación del rol. Un administrador debe cambiarlo a **dev** primero.
- **Eres editor y no ves «Colaboradores».** Solo los gestiona el propietario.

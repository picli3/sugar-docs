# Estructura de un proyecto YAML

Un proyecto completo tiene tres claves obligatorias: `name`, `nodes` y `edges`. Cualquier lector puede consultarlo en la pestaña **YAML**. Para editarlo necesitas permiso de edición.

[Descargar complete.yaml](/complete.yaml)

## Ejemplo mínimo {#minimal}

Este documento se puede importar tal cual:

```yaml
name: Minimal project
nodes:
  - id: supply
    position: { x: 0, y: 0 }
    block:
      name: Supply
      function: 5 V supply
      ports:
        - { id: out, label: OUT, protocol: POWER, direction: out, voltage: 5 }
edges: []
```

| Clave | Contenido | Referencia |
| --- | --- | --- |
| `name` | Nombre del proyecto | |
| `nodes` | Lista de bloques y anotaciones | [Bloques](./nodes.md) |
| `edges` | Lista de cables. Usa `[]` si no hay ninguno | [Cables](./edges.md) |

## Dónde va cada fragmento {#fragments}

En estas páginas, los ejemplos que empiezan por `- id:` son elementos de una lista. No se importan solos:

- Un bloque va dentro de `nodes`, con dos espacios antes del guion.
- Un puerto va dentro de `ports`, en el `block` de un nodo.
- Un cable va dentro de `edges`.

La sangría usa espacios y no tabuladores. Los elementos de una lista deben empezar en la misma columna.

## Editar y aplicar {#apply}

1. Abre la pestaña **YAML** y cambia el texto. El botón **Aplicar YAML** se activa.
2. Pulsa el botón. Sugar comprueba todo el documento y actualiza el tablero.
3. Pulsa **Guardar revisión**. Aplicar no guarda en el servidor.

Al guardar, Sugar normaliza el formato. Los comentarios que empiezan por `#` se pierden.

![Pestaña YAML junto al diagrama que describe](/images/es/yaml.png)

## Límites {#limits}

| Elemento | Máximo |
| --- | --- |
| Tamaño | 2 MB |
| Bloques y anotaciones | 500 |
| Conexiones | 2000 |
| Puertos | 128 por bloque y 10 000 por proyecto |
| Nombres | 800 bytes UTF-8 |
| Identificadores | 256 bytes UTF-8 |
| Protocolo | 400 bytes UTF-8 |
| Clave de propiedad | 200 bytes UTF-8 |

## Si el resultado es distinto {#checks}

- **«El proyecto requiere name, nodes y edges».** Has pegado un fragmento en lugar del documento completo.
- **Error de YAML con número de línea.** Revisa la sangría de esa línea y de la anterior. Pon entre comillas los textos que contengan `: ` o ` #`, y los colores.
- **No se puede guardar.** Hay cambios sin aplicar.

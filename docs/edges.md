# Cables y anotaciones en YAML

Los cables van en `edges`. Las anotaciones van en `nodes`, porque ocupan una posición en el tablero.

[Descargar complete.yaml](/complete.yaml)

## Un cable {#wire}

```yaml [complete.yaml]
- { id: supply, source: usb, sourcePort: vbus, target: sensor, targetPort: vdd, route: { x: 330, y: 150 } }
```

| Campo | Uso |
| --- | --- |
| `id` | Identificador único del cable |
| `source`, `sourcePort` | `id` del bloque de origen y de su puerto |
| `target`, `targetPort` | `id` del bloque de destino y de su puerto |
| `route` | Opcional. Recorrido manual con `x`, `y` y, si hace falta, `targetX` |

El origen debe ser `out` o `bidirectional`. El destino debe ser `in` o `bidirectional`. Tienen que estar en bloques distintos y compartir protocolo o declararlo en [`compatibleWith`](./converters.md).

## Añadir un cable sin ratón {#add}

1. Localiza en `nodes` los `id` de los dos bloques y sus puertos.
2. Añade una línea a `edges` con un `id` nuevo. No incluyas `route`.
3. Pulsa **Aplicar YAML**, comprueba la línea y guarda.

## Una anotación {#annotation}

En `nodes`, cada anotación lleva `ports: []`. Tanto `width` como `height` admiten de 32 a 4096 px.

```yaml [complete.yaml]
- id: note
  position: { x: 0, y: 320 }
  annotation: { kind: text, width: 260, height: 88, text: Demo circuit, fontSize: 22, fontWeight: 600, italic: false, align: left, color: "" }
  block: { name: Text, function: annotation, ports: [] }
```

Es más cómodo crearlas con [Texto o Imagen](./annotations.md) y usar el YAML para retocarlas.

En las anotaciones de texto, `showAuthor: true` activa [Mostrar autor](./annotations.md#author). Si omites el campo, la firma queda oculta. Sugar verifica `author` al guardar. Omite ese identificador en tus plantillas.

## Si el resultado es distinto {#checks}

- **El puerto de origen o destino no existe.** Compara los `id`, no los nombres visibles.
- **La dirección no es válida.** Intercambia origen y destino.
- **El cable se rechaza por voltaje.** Consulta [conexiones nuevas y existentes](./warnings.md#existing).

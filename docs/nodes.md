# Bloques en YAML

Cada elemento de `nodes` coloca un bloque o una anotación en el tablero.

[Descargar complete.yaml](/complete.yaml)

## Un bloque completo {#block}

Este nodo va dentro de `nodes` en complete.yaml:

```yaml [complete.yaml]
- id: sensor
  position: { x: 420, y: 120 }
  visibleProperties: [Address]
  block:
    name: Sensor
    function: Measure temperature
    model: DEMO-1
    color: "#147D73"
    properties:
      Address: "0x48"
      notes: Check the address pin.
      urls:
        - Datasheet: https://example.com/datasheet
    ports:
      - { id: vdd, label: VDD, protocol: POWER, direction: in, voltageRange: { min: 2.7, max: 5.5 }, maxConnections: 1 }
      - { id: i2c, label: I2C, protocol: I2C, direction: bidirectional, logicVoltageFrom: vdd }
```

| Campo | Obligatorio | Uso |
| --- | --- | --- |
| `id` | Sí | Identifica el nodo. Los cables lo usan. No se puede repetir |
| `position` | Sí | Coordenadas `x` e `y` en el tablero |
| `block.name`, `block.function` | Sí | Nombre y función |
| `block.ports` | Sí | Lista de [puertos](./ports.md). Puede ser `[]` |
| `block.model`, `block.color`, `block.image` | No | Modelo, color `"#RRGGBB"` e imagen |
| `block.properties` | No | Datos propios, hasta 256 |
| `visibleProperties` | No | Propiedades que se muestran en el tablero |

`properties.notes` y `properties.urls` aparecen como **Notas** y **Enlaces**. No se pueden incluir en `visibleProperties`.

## Campos que escribe Sugar {#managed}

`libraryId` y `libraryVersion` relacionan el bloque con su [definición](./versions.md). `groupId` y `positionLocked` guardan el grupo y el bloqueo. Consérvalos al editar. No copies `libraryId` a un bloque distinto.

## Cambiar un identificador {#ids}

El nombre visible se puede cambiar sin consecuencias. Si cambias el `id`, cambia también `source` o `target` en todos sus cables. De lo contrario, Sugar rechazará el documento.

## Si el resultado es distinto {#checks}

- **Identificador duplicado.** Al copiar un nodo hay que darle otro `id`.
- **La propiedad no se ve.** El nombre en `visibleProperties` debe coincidir, con las mismas mayúsculas.
- **`0x48` se ha convertido en 72.** Escríbelo entre comillas para conservarlo como texto.

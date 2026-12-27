# Puertos en YAML

Los puertos van en `block.ports`. Los cables los localizan por `id`, así que puedes cambiar su orden o su etiqueta sin perder conexiones.

[Descargar complete.yaml](/complete.yaml)

## Dos puertos de ejemplo {#example}

Van dentro de `ports`, en el bloque `sensor`:

```yaml [complete.yaml]
- { id: vdd, label: VDD, protocol: POWER, direction: in, voltageRange: { min: 2.7, max: 5.5 }, maxConnections: 1 }
- { id: i2c, label: I2C, protocol: I2C, direction: bidirectional, logicVoltageFrom: vdd }
```

## Campos comunes {#common}

| Campo | Obligatorio | Valores |
| --- | --- | --- |
| `id` | Sí | Único dentro del bloque |
| `label` | Sí | Texto visible |
| `protocol` | Sí | `POWER`, `GPIO`, `I2C`, `SPI`, `ANALOG` u otro nombre |
| `direction` | Sí | `in`, `out` o `bidirectional` |
| `compatibleWith` | No | Otros protocolos admitidos, por ejemplo `[GPIO, ANALOG]` |
| `maxConnections` | No | Número entero de cables, desde 1 |
| `color` | No | `"#RRGGBB"`, siempre entre comillas |

## Voltaje según el tipo {#voltage}

| Campo | Dónde se admite | Se excluye con |
| --- | --- | --- |
| `voltage` | Salida o bidireccional POWER. Mayor que 0 | `voltageFrom` |
| `voltageFrom` | Salida o bidireccional POWER. `id` de otro puerto POWER del bloque | `voltage` |
| `voltageRange` | Entrada POWER o bidireccional. `0 ≤ min ≤ max` y `max > 0` | |
| `logicVoltage` | Señal digital. 1.2, 1.5, 1.8, 2.5, 2.8, 3, 3.3 o 5 | `logicVoltageFrom` |
| `logicVoltageFrom` | Señal digital. `id` de un puerto POWER del bloque | `logicVoltage` |
| `electrical` | Señal digital. Consulta [límites eléctricos](./electrical.md) | |

Escribe los decimales con punto y sin la unidad: `3.3`, no `3,3 V`.

## Reordenar puertos {#order}

1. Mueve la línea completa del puerto a otra posición de `ports`.
2. Pulsa **Aplicar YAML**. Cambia el orden visual, pero los cables siguen en el mismo `id`.

Un puerto bidireccional muestra un conector a cada lado. Es un solo puerto y ambos cuentan para `maxConnections`.

## Si el resultado es distinto {#checks}

- **El voltaje heredado no es válido.** `voltageFrom` y `logicVoltageFrom` usan el `id` y no la etiqueta. El puerto debe ser POWER, estar en el mismo bloque y ser distinto del actual.
- **El nivel lógico no se admite.** Usa uno de los valores de la tabla.
- **Un cable apunta a un puerto inexistente.** Cambiaste un `id`. Actualiza `sourcePort` o `targetPort`.

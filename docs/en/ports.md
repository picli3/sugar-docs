# Ports in YAML

Ports go in `block.ports`. Wires find them by `id`, so you can change their order or label without losing connections.

[Download complete.yaml](/complete.yaml)

## Two example ports {#example}

They go inside `ports`, in the `sensor` block:

```yaml [complete.yaml]
- { id: vdd, label: VDD, protocol: POWER, direction: in, voltageRange: { min: 2.7, max: 5.5 }, maxConnections: 1 }
- { id: i2c, label: I2C, protocol: I2C, direction: bidirectional, logicVoltageFrom: vdd }
```

## Common fields {#common}

| Field | Required | Values |
| --- | --- | --- |
| `id` | Yes | Unique within the block |
| `label` | Yes | Visible text |
| `protocol` | Yes | `POWER`, `GPIO`, `I2C`, `SPI`, `ANALOG` or another name |
| `direction` | Yes | `in`, `out` or `bidirectional` |
| `compatibleWith` | No | Other accepted protocols, such as `[GPIO, ANALOG]` |
| `maxConnections` | No | Whole number of wires, from 1 |
| `color` | No | `"#RRGGBB"`, always quoted |

## Voltage by type {#voltage}

| Field | Where it is allowed | Cannot be used with |
| --- | --- | --- |
| `voltage` | POWER output or bidirectional. Greater than 0 | `voltageFrom` |
| `voltageFrom` | POWER output or bidirectional. `id` of another POWER port in the block | `voltage` |
| `voltageRange` | POWER input or bidirectional. `0 ≤ min ≤ max` and `max > 0` | |
| `logicVoltage` | Digital signal. 1.2, 1.5, 1.8, 2.5, 2.8, 3, 3.3 or 5 | `logicVoltageFrom` |
| `logicVoltageFrom` | Digital signal. `id` of a POWER port in the block | `logicVoltage` |
| `electrical` | Digital signal. See [electrical limits](./electrical.md) | |

Write numbers without the unit: `3.3`, not `3.3 V`.

## Reorder ports {#order}

1. Move the port’s whole line to another position in `ports`.
2. Click **Apply YAML**. The visual order changes, but wires stay on the same `id`.

A bidirectional port shows a connector on each side. It is a single port and both sides count toward `maxConnections`.

## If your results differ {#checks}

- **The inherited voltage is invalid.** `voltageFrom` and `logicVoltageFrom` use the `id`, not the label. The port must be POWER, in the same block and different from the current one.
- **The logic level is not accepted.** Use one of the values in the table.
- **A wire points to a missing port.** You changed an `id`. Update `sourcePort` or `targetPort`.

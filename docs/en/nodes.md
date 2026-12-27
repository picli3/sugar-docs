# Blocks in YAML

Each item in `nodes` places a block or note on the board.

[Download complete.yaml](/complete.yaml)

## A complete block {#block}

This node goes inside `nodes` in complete.yaml:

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

| Field | Required | Purpose |
| --- | --- | --- |
| `id` | Yes | Identifies the node. Wires refer to it. It must be unique |
| `position` | Yes | `x` and `y` coordinates on the board |
| `block.name`, `block.function` | Yes | Name and function |
| `block.ports` | Yes | List of [ports](./ports.md). It can be `[]` |
| `block.model`, `block.color`, `block.image` | No | Model, `"#RRGGBB"` color and image |
| `block.properties` | No | Your own data, up to 256 entries |
| `visibleProperties` | No | Properties shown on the board |

`properties.notes` and `properties.urls` appear as **Notes** and **Links**. They cannot be listed in `visibleProperties`.

## Fields written by Sugar {#managed}

`libraryId` and `libraryVersion` link the block to its [definition](./versions.md). `groupId` and `positionLocked` store the group and lock. Keep them when editing. Do not copy `libraryId` to a different block.

## Change an identifier {#ids}

You can change the visible name freely. If you change the `id`, also change `source` or `target` in all its wires. Otherwise Sugar rejects the document.

## If your results differ {#checks}

- **Duplicate identifier.** A copied node needs its own `id`.
- **The property is not shown.** The name in `visibleProperties` must match, including upper and lower case.
- **`0x48` has become 72.** Put it in quotes to keep it as text.

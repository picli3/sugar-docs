# Wires and notes in YAML

Wires go in `edges`. Notes go in `nodes`, because they occupy a position on the board.

[Download complete.yaml](/complete.yaml)

## A wire {#wire}

```yaml [complete.yaml]
- { id: supply, source: usb, sourcePort: vbus, target: sensor, targetPort: vdd, route: { x: 330, y: 150 } }
```

| Field | Purpose |
| --- | --- |
| `id` | Unique wire identifier |
| `source`, `sourcePort` | `id` of the starting block and its port |
| `target`, `targetPort` | `id` of the destination block and its port |
| `route` | Optional. Manual path with `x`, `y` and, if needed, `targetX` |

The source must be `out` or `bidirectional`. The target must be `in` or `bidirectional`. They must be on different blocks and share a protocol or declare it in [`compatibleWith`](./converters.md).

## Add a wire without a mouse {#add}

1. In `nodes`, find the `id` of both blocks and their ports.
2. Add a line to `edges` with a new `id`. Leave out `route`.
3. Click **Apply YAML**, check the line and save.

## A note {#annotation}

In `nodes`, each annotation requires `ports: []`. Both `width` and `height` accept 32 to 4096 px.

```yaml [complete.yaml]
- id: note
  position: { x: 0, y: 320 }
  annotation: { kind: text, width: 260, height: 88, text: Demo circuit, fontSize: 22, fontWeight: 600, italic: false, align: left, color: "" }
  block: { name: Text, function: annotation, ports: [] }
```

It is easier to create notes with [Text or Image](./annotations.md) and use YAML for small changes.

For text notes, `showAuthor: true` enables [Show author](./annotations.md#author). Omitting it hides the signature. Sugar verifies `author` when saving. Leave that identifier out of templates.

## If your results differ {#checks}

- **The source or target port does not exist.** Compare the `id` values, not the visible names.
- **The direction is invalid.** Swap source and target.
- **The wire is rejected because of voltage.** See [new and existing connections](./warnings.md#existing).

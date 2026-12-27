# Structure of a YAML project

A complete project has three required keys: `name`, `nodes` and `edges`. Any reader can view it in the **YAML** tab. You need edit permission to change it.

[Download complete.yaml](/complete.yaml)

## Minimal example {#minimal}

You can import this document as it is:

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

| Key | Contents | Reference |
| --- | --- | --- |
| `name` | Project name | |
| `nodes` | List of blocks and notes | [Blocks](./nodes.md) |
| `edges` | List of wires. Use `[]` if there are none | [Wires](./edges.md) |

## Where each fragment goes {#fragments}

On these pages, examples that start with `- id:` are list items. They cannot be imported alone:

- A block goes inside `nodes`, with two spaces before the dash.
- A port goes inside `ports`, in a node’s `block`.
- A wire goes inside `edges`.

Indent with spaces, not tabs. Items in a list must start in the same column.

## Edit and apply {#apply}

1. Open the **YAML** tab and change the text. The **Apply YAML** button becomes available.
2. Click it. Sugar checks the whole document and updates the board.
3. Click **Save revision**. Applying does not save to the server.

Sugar normalizes the format when saving. Comments starting with `#` are lost.

![YAML tab next to the diagram it describes](/images/en/yaml.png)

## Limits {#limits}

| Item | Maximum |
| --- | --- |
| Size | 2 MB |
| Blocks and notes | 500 |
| Connections | 2000 |
| Ports | 128 per block and 10,000 per project |
| Names | 800 UTF-8 bytes |
| Identifiers | 256 UTF-8 bytes |
| Protocol | 400 UTF-8 bytes |
| Property key | 200 UTF-8 bytes |

## If your results differ {#checks}

- **“El proyecto requiere name, nodes y edges”.** This message appears in Spanish. You pasted a fragment instead of the whole document.
- **YAML error with a line number.** Check the indentation of that line and the previous one. Quote text containing `: ` or ` #`, and colors.
- **You cannot save.** There are changes waiting to be applied.

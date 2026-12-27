# Connecting blocks

You need permission to edit. A wire goes from an output or bidirectional port to an input or another bidirectional port, on different blocks.

## Add a wire {#connect}

1. Drag from the right-hand connector of the first block.
2. Drop on the left-hand connector of the second.
3. Check that the line appears and that **Voltages** shows ✓ or the warning you expected.

Protocols must match, or one port must [accept the other’s](./converters.md).

Without a mouse, add the wire in the **YAML** tab and click **Apply YAML**. See [wires](./edges.md).

## Adjust the route {#route}

1. Select the wire. With the keyboard, use **Tab** and **Enter**.
2. Drag the handles that appear on the line.
3. To return to the automatic path, click **Reset route** in **Properties**.

![Selected wire with its route handles and the Reset route and Remove connection buttons](/images/en/wiring.png)

## Remove a wire {#remove}

Select it and press **Delete**, or click **Remove connection** in **Properties**. Blocks and their fixed values do not change. Voltages that arrived through that wire no longer do.

## If your results differ {#checks}

- **The wire is not created and an error appears.** Read which port it names. Usually a logic voltage is missing, two voltages differ or a supply is outside the input range. See [voltage warnings](./warnings.md).
- **The port accepts no more wires.** It may have a `maxConnections` limit.
- **You do not see the buttons.** The panel is hidden. Click **Panel** and open **Properties**.

# Editing a block in a project

Changes in **Properties** only affect that copy of the block in this project. They do not change the library or other projects. You need permission to edit.

## Change its details {#edit}

1. Click the block. **Properties** opens.
2. Edit **Name**, **Function**, **Model**, **Header color** or **Notes**.
3. Under **Links**, enter a name and a URL starting with `http://` or `https://`, then click **Add link**.
4. Save the revision.

A block with notes shows an icon on its header.

## Show details on the board {#visible}

Under **Block properties**, check the values you want to see below the model. For example, check **Address** on a sensor to show `0x48`. Each block remembers its own selection.

Add new properties in the **YAML** tab, inside `block.properties`. See [blocks](./nodes.md).

![Sensor properties with the Address box checked](/images/en/properties.png)

## Adjust ports {#ports}

Expand a port under **Ports** to change its voltage, logic level or accepted protocols. Click **Apply voltage** after editing a POWER port. See [power](./power.md) and [logic levels](./logic.md).

## If your results differ {#checks}

- **The change does not appear in another project.** This is expected. To reuse it, edit the block in **Library**.
- **A port change is rejected.** A connection depends on that value. Remove the wire first or fix the other end.
- **Fields are disabled.** You have read-only access, or there is YAML waiting to be applied.

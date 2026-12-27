# Selecting and arranging blocks

You need permission to edit. On Mac, use **⌘** instead of **Ctrl**.

## Select several {#select}

- **Shift + click** adds a block to the selection or removes it.
- **Shift + drag** selects an area.
- **Ctrl + A** selects everything and **Esc** clears the selection.

Arrow keys move the selection 5 px. With **Shift**, 20 px.

## Group and lock {#group}

1. Select two or more blocks.
2. Press **Ctrl + G** to group them. They now move together.
3. Press **L** to lock their position. You can still edit a locked block, but it does not move.
4. To undo this, use the **Unlock** and **Ungroup** buttons on the board.

Groups and locks are saved with the project.

![Two grouped and locked blocks with the Ungroup and Unlock buttons](/images/en/selection.png)

## Copy, align and undo {#arrange}

| Action | Shortcut |
| --- | --- |
| Duplicate | **Ctrl + D** |
| Copy, cut, paste | **Ctrl + C**, **X**, **V** |
| Align to edge | **Alt + arrows** |
| Center on X or Y | **Alt + Shift + ←** or **↑** |
| Distribute (three or more) | **Shift + H** or **Shift + V** |
| Undo and redo | **Ctrl + Z** and **Ctrl + Shift + Z** |
| Delete | **Delete** or **Backspace** |

Duplicating one block creates a copy without wires. Duplicating several also copies the wires between them. Deleting a block removes its connections.

## If your results differ {#checks}

- **A block does not move.** Look for the lock on its header and click **Unlock**.
- **Undo does not bring back an older change.** Editing history lasts while the project is open. To return to something already saved, [restore a revision](./restore.md).
- **Pasting fails.** The result would exceed 500 blocks or 2000 connections.

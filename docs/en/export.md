# Exporting the diagram

With read access you can export the current board, including unsaved changes. If you edited the YAML text, click **Apply YAML** before exporting to include it.

## Download {#download}

1. Open the project and click **Export**.
2. Choose a format.

| Option | Use it for |
| --- | --- |
| Export YAML | A complete copy you can import again |
| Download SVG | Documents and printing, with no loss of sharpness |
| Download PNG | Presentations and messages |

The file is named after the project. SVG and PNG include a small Sugar mark.

![Export menu with the YAML, SVG and PNG options](/images/en/export.png)

## What the YAML contains {#yaml}

It includes blocks, notes, positions, connections and image addresses. **It does not include image files, KiCad schematics, history or members.** To download everything you own, use the [data copy](./data.md).

PNG and SVG omit [text signatures](./annotations.md#author). Exported YAML leaves out author IDs. To include a credit in the image, write it in the note itself.

## If your results differ {#checks}

- **The export differs from what other people see.** You have unsaved changes.
- **An external image is missing from the SVG or PNG.** Its website may block copying. Upload it to your gallery.
- **An image is missing after importing on another installation.** `/api/images/…` addresses only work on the original installation.

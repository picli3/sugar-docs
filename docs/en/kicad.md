# Attaching KiCad schematics

A block in your library can carry a `.kicad_sch` schematic of up to 1 MB. You need permission to edit the block.

## Attach {#attach}

1. In **Library**, open the block and the **Files** tab.
2. Under **KiCad schematic**, choose the file. You will see **File pending save**.
3. Click **Save revision**. This creates a new block version and Sugar returns to **Details**.
4. Open **Files** again and check that **Download KiCad schematic** appears.

To replace it, choose another file and save. To remove it, click **Remove schematic** and save.

![Files tab with the link to download the schematic](/images/en/kicad.png)

## Download from a project {#download}

Blocks with a schematic show a download icon on their header. It also works for readers and for anyone opening the project through a link.

A project created before the schematic was attached does not receive it automatically. [Update the block](./versions.md#update) to include it.

## If your results differ {#checks}

- **“The file is not a KiCad schematic”.** Upload the `.kicad_sch` file, not the `.kicad_pro` project or a ZIP. Open and save it in a recent version of KiCad first.
- **The pending file disappeared.** You switched blocks before saving. Choose it again.
- **The schematic does not draw the diagram.** Sugar stores it as an attachment. It does not import its components or connections.

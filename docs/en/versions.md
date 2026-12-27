# Instances and definitions

The **definition** is the block in the library. An **instance** is the copy in a project, along with the version number it came from. Changing one does not change the other.

## Example with two projects {#example}

1. Create a block called **Sensor demo** in your library and save it as v1.
2. Add it to two projects, **A** and **B**, and save both.
3. In the library, change the **Model** and save. The definition becomes v2.
4. Return to **Projects**. Both show **1 outdated block** and keep the previous model.
5. Update only **A** with the steps below.

| | Library | Project A | Project B |
| --- | --- | --- | --- |
| Before | v2 | v1 | v1 |
| After | v2 | v2 | v1 |

## Update an instance {#update}

1. Open the project and select the block.
2. In **Properties**, click **Update to version N**.
3. Review the values and **Voltages**, then save.

**Updating replaces the whole definition of that instance.** If you changed the name, ports or notes in the project, write them down first. Connections are kept if their ports have the same `id`.

![Outdated block with the button to update its version](/images/en/versions.png)

## Library versions {#library}

In the **Versions** tab you can view, compare and restore. Restoring v1 creates a new version with that content.

## If your results differ {#checks}

- **The update is rejected.** The new version removed a connected port or changed its voltage. Remove the affected wire, update and reconnect.
- **Restoring asks for a category.** The one used by that version is no longer active. Choose another.
- **There is no button.** The instance already uses the latest version or does not come from a library you can see.

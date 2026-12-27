# Your first project

You need a **dev** or **Admin** account. New projects are private.

## Create from a template {#template}

1. In **Projects**, click **New project**.
2. Enter a name and choose a **Template**.
3. Click **Create**. The board opens.

| Template | Contents |
| --- | --- |
| Empty project | A board with no blocks |
| Sensor node | Connected example blocks |
| Power supply | Connected example blocks |

Templates copy their blocks into your project. They add nothing to your library.

![New project form with the Sensor node template](/images/en/start.png)

## Import a YAML file {#import}

[Download battery.yaml](/battery.yaml)

1. In **Projects**, click **Import YAML** and choose the file.
2. Sugar validates it, creates a project and opens it. This example creates **Battery 6 V** with three blocks.

Each import creates a new project. It never replaces one with the same name.

## Save and reopen {#save}

1. Move a block. The cloud next to the name shows **Unsaved changes**.
2. Click the cloud to open the save form.
3. Add an optional summary and click **Save revision**. To save directly without opening the form, press **Ctrl + S** (**⌘ + S** on Mac).
4. Check that the cloud shows **Project saved** and the version number has increased.
5. Click **Projects** in the top bar and open the project again.

## If your results differ {#checks}

- **“New project” is missing.** Your account has the **view** role, which is read-only. Ask the administrator to change it.
- **“El proyecto requiere name, nodes y edges”.** This message appears in Spanish and means the project needs `name`, `nodes` and `edges`. The file may be a block or a fragment. See the [YAML structure](./yaml.md).
- **Voltage outside range or incompatible levels on import.** Sugar rejects the whole file. Fix the connection named in the message and import it again.

# Creating blocks and categories

You need a **dev** or **Admin** account. Anything created with a **dev** account goes to your personal library.

## Create a category {#categories}

1. In **Library**, click **Manage categories**.
2. Enter the name.
3. Keep **Top-level category** for the first level, or choose an existing one to create a subcategory.
4. Choose an icon. It is required at the top level. A subcategory can inherit it.
5. Click **Create**.

## Create a block {#create}

1. Click **New block**.
2. In **Details**, fill in **Name** and **Function**, and choose a **Category**. All three are required.
3. Under **Ports**, review voltage and protocols. To add or remove ports, use the **YAML** tab. See the [port reference](./ports.md).
4. In **Files**, add an image, links or a [KiCad schematic](./kicad.md) if you want.
5. Enter a summary and click **Save revision**. The block becomes v1.

Each later save creates another version.

![New block form with name, function and category](/images/en/blocks.png)

## Start from an existing block {#copy}

Open the block and click **Create personal copy**. Review the copy and save it. This lets you adapt a shared catalog block without changing the original.

## If your results differ {#checks}

- **“El bloque requiere name y function”.** This message appears in Spanish. Fill in **Name** and **Function**.
- **“Select a category before saving this block”.** Choose one from the list. If none fits, create it.
- **“Check the ports in the block YAML”.** There is an error in the `ports` list. Fix it in the **YAML** tab.

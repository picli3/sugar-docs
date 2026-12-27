# Saving, drafts and conflicts

Drafts stay in your browser. If you request an [AI analysis](./ai.md#request), people with access to the history can also see the board changes included in that analysis.

| Place | What it holds | Who can see it |
| --- | --- | --- |
| YAML tab | Text you have not applied yet | You, while the project is open |
| Browser draft | Board changes or unapplied YAML for up to 7 days | You, in that browser |
| Server | Saved revisions | Everyone with access to the project |

## Apply and save {#save}

1. If you edited the **YAML** tab, click **Apply YAML**. The board updates, but nothing is saved yet.
2. Click the cloud and choose **Save revision**, or press **Ctrl + S** to save immediately.
3. Wait for **Project saved**.

## Recover a draft {#recover}

When you reopen the project, choose **Recover changes** or **Discard**. If you recover pending text, review the **YAML** tab and click **Apply YAML** before saving.

The draft is removed when you save, discard, sign out or close your account. It is kept if your session expires. It is not copied to other browsers or devices.

![Unsaved changes notice with the Recover changes and Discard buttons](/images/en/drafts.png)

## Resolve a conflict {#conflict}

If someone else saves while you are editing, your save stops and you can choose:

- **Save my version as a new revision** makes yours the current one. The other stays in **History**. Sugar does not merge them.
- **Download my version (YAML)** lets you compare before deciding.
- **Discard my changes and load the server version** removes yours.

If both versions have useful changes, download yours, load the server version and redo by hand what is missing.

## If your results differ {#checks}

- **“Apply your YAML changes before saving”.** Click **Apply YAML**, fix the error if there is one and save again.
- **The draft is missing.** More than 7 days have passed, you signed out or you are using another browser.
- **Save failed.** Keep the page open. Copy pending YAML to a separate file. **Export YAML** only downloads the applied diagram.

# Restoring a revision

Restoring creates a new revision with the old content. Revisions in between are not deleted. You need permission to edit.

## Return to an earlier version {#restore}

1. Save your current changes. Copy any unapplied YAML to another file first. **Export YAML** only includes the applied diagram.
2. In **History**, [compare](./revisions.md) the current version with the one you want back.
3. Click **Restore** on that version. **It takes effect on the server immediately, without asking for confirmation.**
4. Check that the version number has increased. For example, restoring v1 from v5 creates v6.

You do not need to save afterwards. Other people already see the restored content.

## Undo a restore {#undo}

Restore the version that was current before. In the example, v5. This creates v7 with its content.

## If your results differ {#checks}

- **There is no “Restore”.** It is the current version or you have read-only access.
- **The project changed.** Someone saved before you. Open the project again and review the new version.
- **Visibility and members do not change.** Revisions only contain the diagram.

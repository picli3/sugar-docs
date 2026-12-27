# Comparing revisions

Each save creates a revision with its author, date and summary. Anyone who can read the project can review them.

## View the history {#history}

1. Open the project and the **History** tab, or press **H**.
2. Find the version by number or summary. Use **Load more revisions** if it is not listed.

## Compare two versions {#compare}

1. Under **Compare**, choose the starting version in the first list and the ending version in the second.
2. Click **Compare**.
3. Read the result: lines with `-` were in the starting version and lines with `+` are in the ending one.

Moving a block changes `position`. Editing a wire changes `edges`. The comparison uses saved YAML and leaves out your pending changes.

![Comparison between v1 and v2 showing the changed position lines](/images/en/revisions.png)

## If your results differ {#checks}

- **There are no differences.** Check that you chose two different numbers.
- **The comparison is too large.** The owner can compare the files in their [data export](./data.md#export). As a collaborator, ask for just those two revisions.
- **The author appears as “Sugar user”.** That person has not set a [public name](./profile.md).

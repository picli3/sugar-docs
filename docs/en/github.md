# Syncing with GitHub

Sugar can send each saved revision to a repository. It only sends. It does not read or import changes from GitHub. You need a **dev** or **Admin** account, and the administrator must have enabled the connection.

[Signing in with GitHub](./access.md#external) does not grant repository access. Installing the app and authorizing each destination are separate steps.

## Connect your account {#connect}

If you sign in through a provider and have no Sugar password, [add one first](./security.md#passwordless).

1. In **Settings → GitHub**, click **Install the App on GitHub** and choose only the repositories you plan to use.
2. Return to Sugar, enter your current password and click **Connect GitHub**.
3. Authorize it on GitHub. When you return you will see **Connected account**.

## Choose the destination {#target}

The person who created the project does this:

1. Open the project and the **Settings** tab.
2. Under **GitHub destination**, click **Load available repositories**.
3. Choose the account, the **Repository** and an **Existing branch**.
4. If the repository is public, check the box to accept publication.
5. Click **Authorize and save destination**.

Each revision is stored as `projects/<project id>/revision-<number>.yaml`. Its status appears under **Sync**.

**In a public repository, anyone can read those revisions even if the Sugar project is private.**

## Stop sending {#stop}

- **Disable synchronization** stops that project.
- **Disconnect**, in your account, stops all of them.

Files already sent stay on GitHub. Delete them there if they should not be available.

## If your results differ {#checks}

- **“GitHub connections are not enabled yet”.** Contact the administrator.
- **The repository is not listed.** Check that the App is installed on it and that you have write access.
- **There is no valid authorization.** Reconnect your account and authorize the destination again.
- **Revisions are still pending.** Fix the cause and click **Retry pending revisions**.

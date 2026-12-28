# Security and sessions

Open **Settings → Security and sessions** to check how you can sign in and which sessions are active.

## Connect or remove a sign-in method {#methods}

Under **Sign-in methods**, you can link one account per provider. All connected methods open the same Sugar account.

1. Click **Connect** next to Google, GitHub or X. If the provider is missing, ask your administrator.
2. Enter your current password if you have one and your second factor if enabled. If you have no password and Sugar asks for a recent sign-in, sign out and back in. You have 10 minutes to make the change.
3. Click **Continue with** your chosen provider, select the right account and return to Sugar. Check that the connection date appears.

To disconnect a provider, click **Remove** and confirm. Your other sessions end. If this is your only available method, add another one first. Removing GitHub preserves [repository sync](./github.md). An identity already linked to another Sugar account cannot be connected here.

## Add your first password {#passwordless}

If you see **No password**, click **Add password**. Use at least 12 characters and at most 72 UTF-8 bytes. Confirm with your second factor if prompted. Other sessions end and you can still use the provider.

You need a password to change your email, set up an authenticator, authorize GitHub repositories or close your account.

## Change your password {#password}

1. Enter your current password and a new one with at least 12 characters.
2. Click **Save password**.

This closes every session, including the current one. Sign in again with the new password.

## Review sessions {#sessions}

**Active sessions** shows when each one started and expires. They all expire after 7 days. If you do not recognize one:

1. Click **Close other sessions**.
2. Change your password.

The list does not show the device or location.

![Password change and list of active sessions](/images/en/security.png)

## Second factor {#mfa}

An **Admin** can set up a second factor if the server allows it.

1. Enter your current password and click **Set up authenticator**.
2. Add the key to your authenticator app and enter the code within 10 minutes.
3. Click **Confirm and enable**.
4. **Download the recovery codes. They are shown only once.** Keep them outside Sugar.

If you lose the authenticator, choose **I lost my authenticator** when signing in and use one of those codes. This disables the second factor so you can set it up again.

## If your results differ {#checks}

- **There is no second factor section.** Your account is not an **Admin**.
- **The code is invalid.** Check that your phone sets its time automatically and try the next code.
- **Too many attempts.** Wait up to 15 minutes.

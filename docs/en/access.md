# Signing in to Sugar

Sign in with your email and password. **Create account** and **Forgot password** only appear if the administrator of your installation has enabled them. If they are missing, ask the administrator for an account or a new password.

## Sign in with Google, GitHub or X {#external}

**Already use Sugar?** Sign in as usual and [connect the provider from your account](./security.md#methods). This keeps your projects and permissions together. Matching email addresses do not automatically link accounts.

1. On the sign-in screen, choose **Continue with Google**, **Continue with GitHub** or **Continue with X**. Only providers enabled on your installation appear.
2. Choose your account on the provider’s site and return to Sugar in the same browser. If the account is already linked, complete the second factor when prompted.
3. If you are new and registration is open, Sugar may ask for your email. Open the verification link in that browser within 10 minutes.
4. Review your language and news preferences. Click **Create account**. You can [add a password](./security.md#passwordless) later.

If you cancel or the attempt expires, start again from Sugar. If your provider is missing, use another method you have already connected. [Password recovery](./access.md#recover) can also set your first password if you have a verified email and recovery is enabled.

![Example sign-in screen with all three providers enabled on a test installation](/images/en/access.png)

## Create an account {#register}

1. On the sign-in screen, click **Create account**.
2. Enter your email and click **Send verification link**.
3. Open the link in the message. It expires in 30 minutes and works once.
4. Choose a password with at least 12 characters and no more than 72 UTF-8 bytes. Repeat it in **Confirm password**.
5. Check **Receive news by email**. The categories are selected by default and you can clear them.
6. Click **Verify and create account**, then sign in.

New accounts have the **dev** role, so you can create your own projects and blocks.

## Recover your password {#recover}

1. Click **Forgot password**, enter your email and choose **Send recovery link**.
2. Open the link within 15 minutes.
3. Enter the new password twice and click **Save new password**.

All your sessions are closed. Sign in again with the new password. If you use a second factor, Sugar still asks for it.

## If your results differ {#checks}

- **No message arrives.** Check spam and wait at least one minute before requesting another. Sugar gives the same answer whether or not the account exists.
- **“Invalid or expired link” when recovering.** Request another link. If that fails too, your email is not verified and recovery does not work for that account. Contact the administrator. To avoid this, [verify your email](./profile.md#email) while you can still sign in.
- **Too many requests.** Wait for the number of seconds shown.

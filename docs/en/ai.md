# Reviewing a project with AI

AI comments on the architecture of the diagram. It does not change the project or replace the datasheet. You need permission to edit, and the administrator must have enabled a provider.

## Request a review {#request}

1. Review the board before requesting an analysis. Sugar saves a copy of the diagram with the result, including annotations and unsaved changes. Accounts with read access can retrieve that copy in the [analysis history](./analyses.md). Open the project and click **AI**.
2. Enter an **Optional focus**, such as “Review the sensor supply”.
3. Click **Analyze** to look for problems and missing data, or **Recommend** for improvements.
4. Check the answer against the diagram and the datasheets.

You can keep working while it responds. Only one request can run at a time.

![AI panel with a focus entered and the Analyze and Recommend buttons](/images/en/ai.png)

## What is sent {#context}

| Sent to the provider | Not sent |
| --- | --- |
| Project name and your focus | Images and notes on the board |
| Name, function, model, properties and ports of each block | Emails and accounts |
| Connections | Other projects and history |
| **Board changes you have not saved yet** | Linked files or pages |

Sugar leaves out properties whose name suggests a password, token, email or image. It cannot recognize a secret inside ordinary text. **Do not write secrets in names, notes or descriptions.**

Pending YAML must be applied first. AI does not receive the limits in **Advanced electrical settings**. To review those, use [Margins](./margins.md).

## If the quota runs out {#quota}

You will see **Your quota cannot reserve this request**. The provider is not called. Wait for the next period or ask the administrator for more. The rest of Sugar keeps working.

Sugar reserves an estimated amount before each request. If the call fails, that reservation stays until the next period.

## If your results differ {#checks}

- **“AI is unavailable”.** The administrator must configure and enable a provider.
- **“The canvas has changed”.** The answer refers to the earlier state. Request another if the change matters.
- **“Request could not be completed”.** Click **Refresh history** before trying again. The answer may have been saved.
- **The response exceeds the limit.** Use a more specific focus.

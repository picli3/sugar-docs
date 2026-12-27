# Account and project permissions

What you can do depends on two things: your account role, assigned by an administrator, and your permission in each project.

## Account role {#account}

| Role | Allows |
| --- | --- |
| view | Read the catalog and any project it can access |
| dev | Also create its own projects, blocks, categories and images |
| Admin | Also manage accounts, the shared catalog and every project |

## Project permission {#project}

| Action | Visitor with link | Reader | Editor | Owner |
| --- | --- | --- | --- | --- |
| View the diagram and its voltages | Yes | Yes | Yes | Yes |
| Download YAML | Yes | Yes | Yes | Yes |
| Export SVG and PNG | No | Yes | Yes | Yes |
| View history and AI analyses | No | Yes | Yes | Yes |
| Edit, save and restore | No | No | Yes | Yes |
| Request AI analyses | No | No | Yes | Yes |
| Manage members, visibility and links | No | No | No | Yes |

The owner is whoever created the project. An **Admin** has the same permissions in all of them.

In a **public** project, any account on the installation acts as a reader even if it is not a member. It can also see the history.

## If your results differ {#checks}

- **A “view” account cannot be an editor.** This is a limit of the role. An administrator must change it to **dev** first.
- **You are an editor and cannot see “Collaborators”.** Only the owner manages them.

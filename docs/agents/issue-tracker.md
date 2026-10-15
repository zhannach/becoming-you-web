# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues in `zhannach/becoming-you-web`. Use the **GitHub MCP server** (`github` in `.mcp.json`) for all operations. Do not use the `gh` CLI. If the MCP server isn't connected, stop and ask the user to authenticate it with `/mcp` rather than falling back to `gh`.

Use the MCP tools that expose these operations (check the connected server's tool list for exact names):

## Conventions

- **Create an issue**: create an issue with a title and body. Pass multi-line bodies as plain text.
- **Read an issue**: fetch the issue and its comments.
- **List issues**: list issues filtered by state (default `open`) and label. Include title, body, labels, and comments.
- **Comment on an issue**: add a comment.
- **Apply / remove labels**: update the issue's labels.
- **Close**: close the issue, with an optional closing comment.

The repo is always `zhannach/becoming-you-web`; pass it explicitly to every call.

## Pull requests as a triage surface

**PRs as a request surface: no.** _(Set to `yes` if this repo treats external PRs as feature requests; `/triage` reads this flag.)_

When set to `yes`, PRs run through the same labels and states as issues:

- **Read a PR**: fetch the PR with its comments, and fetch its diff.
- **List external PRs for triage**: list open PRs with title, body, labels, author, `authorAssociation`, and comments. Keep only `authorAssociation` of `CONTRIBUTOR`, `FIRST_TIME_CONTRIBUTOR`, or `NONE` (drop `OWNER`/`MEMBER`/`COLLABORATOR`).
- **Comment / label / close**: use the PR equivalents of the issue operations above.

GitHub shares one number space across issues and PRs, so a bare `#42` may be either: look it up as a PR first, and fall back to an issue.

## When a skill says "publish to the issue tracker"

Create a GitHub issue.

## When a skill says "fetch the relevant ticket"

Fetch the issue and its comments.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as tickets.

- **Map**: a single issue labelled `wayfinder:map`, holding the Notes / Decisions-so-far / Fog body. Create it with that label.
- **Child ticket**: an issue linked to the map as a GitHub sub-issue. If the MCP server can't set sub-issue links, add the child to a task list in the map body and put `Part of #<map>` at the top of the child body. Labels: `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Once claimed, the ticket is assigned to the driving dev.
- **Blocking**: GitHub's **native issue dependencies** are the canonical representation. If the MCP server supports adding a `blocked_by` edge, use it. The edge needs the blocker's numeric **database id**, not its `#number` or `node_id`. If the server doesn't support dependencies, fall back to a `Blocked by: #<n>, #<n>` line at the top of the child body. A ticket is unblocked when every blocker is closed.
- **Frontier query**: list the map's open children, drop any with an open blocker or an assignee; first in map order wins.
- **Claim**: assign the issue to the current user (the session's first write).
- **Resolve**: comment with the answer, close the issue, then append a context pointer (gist + link) to the map's Decisions-so-far.

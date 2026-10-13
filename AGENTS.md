# Architecture rules
- Keep the educational postpartum accordion in a dedicated homepage component, separate from the shared footer, so other pages do not repeat the guide.
- Store exercise demonstration video IDs, source attribution, and start offsets with each exercise in Lovable Cloud, and render them through the shared ExerciseVideo component using YouTube privacy-enhanced embeds; this keeps demonstrations editable without changing page code.
## Agent skills

### Issue tracker

GitHub Issues in `zhannach/becoming-you-web`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

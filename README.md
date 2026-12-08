# Tasklet

A tiny task-list app used to demo [DevIntern](https://devintern.com), a self-hosted coding agent that picks up tracker issues and opens pull requests.

```bash
bun install
bun start      # http://localhost:3000
bun test
bun run typecheck
```

The task list can be filtered by All, Active or Done; the selection is kept in the URL hash (`#active`, `#done`).

`GET /api/tasks` returns every task. Add `?status=active` or `?status=done` to filter; any other value returns 400.

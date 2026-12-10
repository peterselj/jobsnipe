# jobsnipe

Watches company job boards hourly and emails new matching roles. A Vite + React + TypeScript page on GitHub Pages, a checker run by GitHub Actions, and Supabase (Postgres + Auth) for data.

Signed-in users see only their own rows (row-level security). Alert emails go to real inboxes, so never trigger a real send while testing.

## This repo's instruments

- `npm test`: vitest for the page, the checker and the database. The database tests run real Postgres in-process (PGlite), so test SQL and row-level security there, not by reasoning about it.
- `npm run build`: type-checks both tsconfigs and builds. CI runs `npm ci`, build, then test.
- `npm run check`: runs the checker CLI (`checker/src/cli.ts`). It needs Supabase secrets; do not run it against production unasked.
- A browser run (`npm run dev`, or the `?demo` and `?tour` pages) for any UI change.

## Primary sources (start here, not from summaries)

- The job boards' own JSON (Greenhouse, Lever, Ashby, Workday), fetched fresh. Not a saved sample, and not what the page shows.
- The Supabase rows and `supabase/migrations/`, which are the schema of record.
- The GitHub Actions logs for "Check job boards" and the heartbeat, for anything about whether checks ran.

## Outside judge

A test that fails on the old code, then the build. For anything about limits or paging, test against the server's real behaviour (for example a max-rows setting below the page size), not a mock that agrees with the code.

## Manual production steps

Supabase migrations are applied by hand in the owner's Supabase account. If a change needs one, put it first in the PR body with the exact file name.

## Working rules

- Open a PR when a branch is ready. Never merge unasked: a merge to `main` deploys to the public site.
- The working protocol and `/deepen <request>` come from the owner's `ambitious` Claude Code plugin, which loads at session start on the owner's computer. This repo no longer keeps its own copy, so cloud sessions run without it.

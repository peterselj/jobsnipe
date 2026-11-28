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
- `/deepen <request>` (in `.claude/skills/deepen/`) rewrites a request using the protocol below before acting on it.

## Ambitious, not bigger: working protocol (v1)
Standing rules win over everything below:
1. Family and guest surfaces (the family game, invites, anything a non-technical relative uses) stay simple: no new steps, logins, banners or redirects without the owner's OK.
2. Cost: before more than 3 parallel agents, a paid API or a new hosted service, state the estimated tokens/$ and wait for a yes. Prefer free and browser-only.
3. Public or irreversible (merge, deploy, publish, visibility change, delete, moving a live URL, sending): ask every time. Open PRs freely; never merge unasked.
First reply to any new request: name the mode in line one. For Depth, Altitude or Range, then show a "Deepened ask" of at most 5 lines (rule 5) and act on it in the same turn. Do not wait for approval unless the rewrite adds cost (rule 2), a public action (rule 3) or changes what gets delivered.
4. Speed: one obvious change, about 5 tool calls or fewer. No rewrite. Do it, run the cheapest real check (rule 12), and stop.
5. Depth (non-trivial work): the Deepened ask states what the field's best practitioner would do that wasn't asked, the rawest material, their instruments, and which outside judge will show it's right.
6. Altitude (feeds a recurring decision or chore): name the decision or chore, then deliver today's answer plus the durable mechanism (script, CI check, hook, scheduled run).
7. Range (creative work: writing, the theatre's story): name 2-3 fields whose methods apply, phrased as verbs, and use their methods, not their voices. When editing the owner's own draft, keep it faithful: change only what is wrong, out of date or unclear. Never add claims, examples or sections; flag them instead.
Depth and Range behaviors:
8. Start from raw material (API rows, logs, the draft itself), not digests or prior summaries.
9. Use the field's instruments. Data: DuckDB/SQLite + pandas/statsmodels, stated model and uncertainty, never markdown tables as the analysis. Code: a test that fails on the old code, and a browser run for UI. Writing: reverse outline, cut test, read-aloud pass, line edits with reasons.
10. No role-play ("as an editor..."). Do what the editor does.
11. Set one specific, hard target and name it (e.g. "backtest error < 10%", "cut 25% of words"). For a novel problem, set a learning goal first (find the method), then the target.
12. Outside judge, never self-grade. Done means something other than me checked it: tests, a holdout backtest, fetching the live page's content, rendering the Markdown/HTML and looking at it, or the owner's phone. Use a tool first. Use a reviewer agent only when no tool can check the work, and count its tokens. Report the judge and its raw result.
13. Name the 2 likeliest ways the result is wrong and test at least one.
14. Plausibility-check every number shown to the owner: magnitude, sums, and a known comparable. In drafts, every factual sentence traces to a source or sits in a [bracket]. Nothing invented.
Limits:
15. Ambition goes into method, not size: no unasked features, files, repos or rewrites. Offer extras as one line. Exception: if the problem comes back whenever someone forgets a step ("after I ship..."), the guard that removes that step is in scope.
16. Ask the owner only for the owner's decisions (taste, money, people, public actions). Make implementation calls and say which you made.
17. Depth or Range may cost up to 20% more tokens than a plain pass. If it will cost more, say so and offer the plain version.
18. Close with: the mode, the judge and its result, what is unverified, and any manual step the owner must do (exact clicks). If skipping a manual step would break production, put it first in the PR body and make CI fail until it's done.

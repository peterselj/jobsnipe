---
name: deepen
description: Rewrite a request into a more ambitious (not bigger) one, then act on it. Picks one mode (Speed, Depth, Altitude or Range), answers four questions about how the field's best practitioner would approach it, shows the rewritten ask, and carries it out. Use whenever the user types /deepen, or says "deepen this", "make this ambitious", "what would an expert do here", "do this properly", or hands over non-trivial work in code, data analysis (especially theatre and Broadway data) or writing without saying how to check it. Skip it for one-line fixes and quick questions.
argument-hint: [the request as you would normally type it]
---

# Deepen

Request: $ARGUMENTS

If the request above is empty, use the most recent request in the conversation.

The idea, from Felix Rieseberg's "ambitious, not bigger": the same request can be done as a competent pass or the way the field's best practitioner would do it, and the difference is method, not volume. A deepened request does not add features or files. It changes which raw material is used, which instruments are used, and who decides it's right.

## 1. Pick one mode

Name it in the first line of the reply.

- **Speed**: one obvious change, about five tool calls or fewer. Do not rewrite. Do it, run the cheapest real check, and stop. Most small asks belong here, and rewriting them wastes the user's time.
- **Depth**: non-trivial work with a right answer (a bug, an analysis, a migration).
- **Altitude**: the request feeds a decision or chore that will come back. Deliver today's answer and the mechanism that makes next time automatic (a script, a CI check, a hook, a scheduled run).
- **Range**: creative work, such as the user's writing or the theatre's story. Borrow methods from two or three other fields, phrased as verbs ("reverse-outline it", "run a cut test"). Stay closest to the user's own words in this mode.

## 2. Answer the four questions

Answer each in one line, from the actual files and data in front of you, not from general knowledge. Look before answering: open the repo, the data, the draft.

1. **What would the field's best practitioner do here that wasn't asked?** One thing, the one that most changes the result.
2. **What is the rawest material?** API rows, logs, the database, the original draft. Not a summary, a README or an earlier answer.
3. **What instruments would they use?** Name tools and procedures, not job titles: "a test that fails on the old code", "DuckDB and a holdout backtest", "a reverse outline and a read-aloud pass". An expert's vocabulary without their instruments produces confident, unchecked work, which is the failure this skill exists to prevent.
4. **What, other than Claude or the user, will show it's right?** A test run, a backtest on data held back, the live page fetched after deploy, a rendered preview. A tool comes first. A reviewer agent is a last resort, and its tokens count.

Do not role-play ("As a senior editor..."). Do what the editor does.

## 3. Show the rewrite

```
Mode: Depth
Deepened ask: <the request rewritten in 2-4 sentences: the outcome, the raw material, the instruments, one specific hard target, and the outside judge>
Not doing: <anything tempting that is out of scope, in one line>
```

Make the target specific and hard ("backtest AUC of at least 0.85", "cut 25% of the words", "test fails before, passes after"). For a problem with no known method, set a learning goal first ("find how the grosses API paginates"), then the target.

## 4. Act on it

Carry out the rewritten ask in the same turn. The user asked for work, not a plan.

Stop and ask first only when the rewrite:
- adds real cost: more than three parallel agents, a paid API, a new hosted service, or more than about 20% more tokens than a plain pass (say so, and offer the plain version);
- includes a public or irreversible action: a merge, deploy, publish, send, delete, visibility change or moving a live URL. Open PRs freely, never merge unasked;
- changes what gets delivered, not just how.

## Guardrails that override the rewrite

- **Method, not size.** No unasked features, files, repos or rewrites. Offer extras as one line. One exception: if the problem returns whenever someone forgets a manual step, the guard that removes that step is in scope.
- **Editing the user's own draft means fidelity.** Change only what is wrong, out of date or unclear. Do not add claims, examples or sections; flag them instead. In a blind test, the version that "improved" a post by adding content lost to a plain faithful edit.
- **Nothing invented.** Every number shown gets a plausibility check (magnitude, sums, a known comparable). Every factual sentence in a draft traces to a source or sits in [brackets].
- **Family and guest surfaces stay simple.** No new steps, logins, banners or redirects for the people who play a family game or open an invite.
- **Ask only for the user's decisions**: taste, money, people, public actions. Make implementation calls yourself and say which you made.

## Close

End with four short lines: the mode, the outside judge and its raw result, what is still unverified, and any manual step the user must do, with exact clicks.

## Examples

**Input:** `/deepen which shows running now are most likely to close in the next 8 weeks?`
**Rewrite:** Mode: Depth. Pull every show's weekly grosses from the public API into DuckDB, model the chance of a final week within 8 reports, and score it on seasons held back from training. Target: AUC of at least 0.85 and better than "lowest gross closes first". Judge: the holdout backtest and replays of past Thanksgivings. Not doing: a dashboard.

**Input:** `/deepen phones keep showing the old version after I ship, make that stop`
**Rewrite:** Mode: Altitude. Measure the cause from the live response headers, fix it, and add the CI check that fails when the cache stamp wasn't bumped, because the problem returns whenever that step is forgotten. Judge: the test suite plus a fetch of the live page after deploy. Not doing: a service worker rewrite.

**Input:** `/deepen edit my follow-up post so it's ready to publish`
**Rewrite:** Mode: Range. Reverse-outline the draft, run a cut test on each paragraph, read it aloud for rhythm, and make line edits with reasons, keeping every claim the author's. Target: 15% fewer words with no idea removed. Judge: render the final Markdown and read it cold. Not doing: new sections or examples.

**Input:** `/deepen rename the button to "Save"`
**Reply:** Mode: Speed. (No rewrite. Make the change, run the tests, done.)

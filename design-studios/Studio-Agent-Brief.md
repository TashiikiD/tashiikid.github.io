# Visual design round · Setup for Codex or Claude Code

Give this file and the [visual design round ZIP](https://tashiikid.github.io/design-studios/visual-design-round.zip) to your local agent. Replace the bracketed details below or describe your decision in chat.

## Request for my agent

Please set up the visual design round skill in this project. Help me explore **[decision]** for **[people]**. The experience I want is **[intent]**. Use **[sources]** and respect **[permissions, privacy and runtime limits]**.

Start with one illustrated round. Ask up to ten related questions together, with two to four choices each. Show pros, cons, what each option opens or closes, and a reason for your recommendation on separate lines. Keep recommendations unselected. Let me challenge assumptions, ask follow-ups and send a single decision brief back to this session.

## Setup checklist for the agent

1. Check for Python 3.10 or newer. Extract the ZIP into the project folder for your harness. Keep the whole skill folder intact. Preserve local changes if it already exists.
   - **Codex** — `.agents/skills/visual-design-round/SKILL.md`
   - **Claude Code** — `.claude/skills/visual-design-round/SKILL.md`
2. Read that file and its `references/local-handoff.md`. Use the built-in example to understand the format. Create a private round with visuals that fit my project. Keep drafts and event files out of version control.
3. From the installed skill folder, start the server and watcher as **two separate commands** in this session. Replace both paths with real private paths. Use the same state folder for both.

```sh
python -B scripts/relay.py serve /path/round.json --state /private/state
python -B scripts/relay.py wait --state /private/state --after 0
```

4. Use the matching wake method below. Give me the private local URL. Keep the server running while I answer. Reply on the page through `relay.py reply` and restart the watcher after each follow-up. Stop after acknowledging my submitted brief.

## What worked in each harness

**Codex** — The waiting command returned the saved event to the agent. When no listener handled it, the relay queued a receipt notice with `codex queue --thread <creator UUID> --message <notice> --resume`. The delayed test notice reached the originating conversation. Keep the active waiter running where possible.

**Claude Code** — The original Q&A tool ran a watcher as a tracked background task. When a person sent an answer, the watcher printed the event and exited. Claude Code’s task-completion notification woke the session. This kit uses the same pattern with Python. Run the second command through the Bash tool with `run_in_background: true`. No separate settings hook is needed.

**Offline fallback** — If the harness cannot route events, say so and use `scripts/build.py` to make standalone HTML. Only the connected local page sends answers to the agent.

## Optional project brief · Build a human–agent design studio

Use the remaining instructions only if I also ask you to build a studio.

Trace one visible outcome to its owning rule. Draw the path through stocks, flows, delays, thresholds and feedback. For each link, distinguish implemented behavior, conditional behavior, proxies and open hypotheses. Show where the calculation happens. Tell me which part is still uncertain.

## Build both sides of the workspace

Give me a browser view to inspect the map, compare runs, select a time and annotate a reading. Give an agent a documented interface to retrieve that exact record, publish a proposal, answer a follow-up and run a comparison. Use the same validated data for both.

Save stable IDs, revisions and a reloadable history. Preserve concurrent drafts and reject stale writes. A fresh session must be able to reopen the version I reviewed, including its annotations. Show the difference when a newer revision exists.

## Test a design together

1. Before changing anything, write down the experience to protect, what would count against the idea and who may accept the trade-off.
2. Pin the starting state, source revision, ordered inputs, timing, random seeds and observation window. Repeat the unchanged run. Compare one intervention with its matched control. Try one adverse case.
3. Show the first divergence and the delayed effects. Keep local outcomes alongside totals. Record missing observations, failed runs and skipped work. Label invented examples, exploratory models and game replays separately.
4. Let me share a specific reading with its time, location, metric, unit and comparison. Attach it to a versioned proposal with a reason and a regression check.
5. Reopen the same experiment in a clean session. Verify the evidence still addresses the proposal. Show the proposed diff and any limitations before asking for a decision.

## Return

Deliver one working example, a short launch guide, the agent commands, two replayable runs, one counterexample, the decision record and the next open question. Keep workspace data local. Do not implement proposed game changes, publish, merge or deploy without explicit authority.

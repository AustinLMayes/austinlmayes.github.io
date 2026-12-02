---
title: "agent-skills: conventions Claude Code actually follows"
short: agent-skills
description: Claude Code skills and hooks that teach agents a team's conventions for commits, code review and deploys, and enforce the ones that can't be left to memory.
where: Personal project
period: 2026
started: "2026"
rank: 10
kind: ai
stats:
  - {value: "200", label: "skills"}
  - {value: "32", label: "enforcement hooks"}
  - {value: "850+", label: "commits since June 2026"}
group: own
order: 2
languages: [Ruby, Markdown]
stack: [Ruby, Markdown, Claude Code, Hooks, MCP]
private_note: The agent-skills repository is private, so there's no public link.
---

## The problem

Agents are quick, but they don't know how your team works. A rule in a long instructions file gets skimmed or forgotten, and the same mistakes come back: the wrong commit style, or a push to a branch that should have been left alone.

## What I built

- A library of skills: short, focused docs that load only when a task needs them, covering conventions, tooling and the context behind them
- Hooks that check an agent's tool calls before they run, for things like commit message style, comment rules and pushes to shared branches
- Each rule lives in one place, and the important ones are enforced by a hook rather than left to the agent remembering

## How a hook holds the line

{% include flow.html steps="Agent::about to run a tool|PreToolUse hook::reads the call|Rule matches?::e.g. push to a shared branch|Block::with the reason and the right route|Allowed::tool runs" %}

<p class="meta">A sketch of the idea, not the production code.</p>

```text
on PreToolUse(tool, input):
    for rule in rules_for(tool):
        if rule.matches(input):
            if rule.kind == "hold-once" and seen_before(input):
                return allow()                     # re-issuing the same call is a deliberate yes
            return block(rule.reason + "\n" + rule.sanctioned_route)
    return allow()
```

Skills are the other half: short Markdown docs with a one-line description, loaded only when a task matches, so the agent reads the convention right when it needs it.

## Why it matters

The skills explain why a rule exists, and the hooks make sure the ones that really matter hold on an overnight run nobody's watching.

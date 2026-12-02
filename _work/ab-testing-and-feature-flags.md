---
title: A/B testing and feature flags for CubeCraft and Rocket
short: A/B testing and feature flags
description: The experimentation and feature-flag system CubeCraft's games and Rocket's services run on, and the rollout patterns I use it for.
where: Ziax · CubeCraft and Rocket
period: 2021 – present
started: "2021"
rank: 9
kind: backend
stats:
  - {value: "Millions", label: "of players a month behind these flags"}
group: ziax
order: 6
stack: [Java, Quarkus, gRPC, GraphQL, Redis, MySQL]
---

## The problem

With millions of players a month, a bad change reaches a lot of people very quickly. The team needed a way to turn a feature on for part of the network, test ideas against each other, and switch something off without a deploy.

## What I built

- The A/B testing and feature-flag system CubeCraft and Rocket both run on
- Rollouts with a flag and a fallback: new paths sit behind a flag and the old path takes over if the new one is cold or erroring
- Shadow mode, where a new check runs and reports what it would have done before it's allowed to enforce
- Per-check flags for CubeCraft's anticheat (aimbot, autoclicker, airspeed, chat and more), per edition, so each detection is tuned on its own on Java and Bedrock

{% include flow.html steps="Check runs::flag + player|Mode?::off, shadow or enforce|Shadow::record what it would have done|Enforce::act on it" %}

## Shadow mode, as a sketch

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn run_check(check, player, input):
    mode = flags.mode(check.flag, player)   // off | shadow | enforce
    if mode == "off": return
    verdict = check.evaluate(input)
    if verdict.flagged:
        metrics.would_have_acted(check, player.edition)
        if mode == "enforce":
            act(verdict)
```

## Why it matters

A lot of the riskier changes I've shipped went out behind a flag first. If something's wrong, a few players see it and I turn it off, instead of everyone seeing it until the next deploy.

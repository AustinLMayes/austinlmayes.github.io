---
title: Player offers and marketing opt-outs
short: Offers and marketing opt-outs
description: A Java gRPC service for Rocket that tracks which offers CubeCraft players see, when each can show again, and the marketing they've opted out of.
where: Ziax · CubeCraft and Rocket
period: 2026
started: "2026"
rank: 11
kind: backend
group: ziax
order: 4
stack: [Java, Quarkus, gRPC, GraphQL]
---

## The problem

CubeCraft prompts players with offers. Without one place keeping track, nothing stopped the same player seeing the same prompt over and over, and there was no single place to honor someone saying "don't send me this kind of thing."

## What I built

- A Java service on gRPC that tracks the offers each player has been prompted with, and when each one can next be shown
- A record of the events around each offer, so the team can see how players respond
- Marketing opt-outs per category, so a player can turn off one kind of message without losing the rest
- The whole thing exposed through Rocket's GraphQL edge, so the game and the web use the same rules

{% include flow.html steps="Game or web::wants to show offer X|GraphQL edge::asks the offers service|Opted out?::by category|Cooldown passed?::next-show time|Show it::record the event and the next time" %}

## Deciding whether to show an offer

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn can_show(player, offer) -> bool:
    if opt_outs.contains(player, offer.category):
        return false
    last = prompts.last(player, offer.id)
    if last != null and now() < last.next_eligible_at:
        return false
    return true

fn record_prompt(player, offer):
    prompts.save(player, offer.id,
                 shown_at = now(),
                 next_eligible_at = now() + offer.cooldown)
    events.emit("offer.prompted", player, offer.id)
```

## Why it matters

Respecting a player's choices shouldn't depend on every feature remembering to check. With it in one service, the check happens the same way for everyone who asks.

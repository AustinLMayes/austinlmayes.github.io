---
title: Porting PGM's damage tracker to Bedrock for CompMC
short: CompMC and Tracker-Bedrock
description: For CompMC I built a Minecraft game framework in Java, and ported PGM's damage and death tracker to NukkitX so Bedrock games know who killed whom.
where: CompMC · Game Developer
period: 2020 – present
started: "2020"
rank: 26
kind: oss
stats:
  - {value: "4", label: "game modes built on the framework"}
  - {value: "6", label: "damage resolvers in the chain"}
group: oss
order: 6
languages: [Java]
repo: https://github.com/Comp-MC/Tracker-Bedrock
stack: [Java, Gradle, NukkitX, Bukkit, BungeeCord]
links:
  - label: Tracker-Bedrock on GitHub
    url: https://github.com/Comp-MC/Tracker-Bedrock
  - label: Radix, CompMC's NukkitX fork
    url: https://github.com/Comp-MC/Radix
---

## The problem

CompMC runs competitive games, and I built them a multi-module Minecraft game framework in Java with Bed Wars, Sky Wars, Spleef and Parkour on top. For Bedrock players the games run on NukkitX, which has no idea who caused a death. Was it the player who knocked you off the edge, the TNT someone lit, or the fall?

## What I built

- A port of PGM's tracker to NukkitX: entity, block, TNT, dispenser, anvil, projectile and spleef trackers that remember who caused what
- An ordered chain of damage resolvers (fall, fire, potion, explosion, falling block, then generic) where the first one that recognizes the damage wins
- A death tracker that keeps the last damage for each player and fires a tracked death event carrying it, plus whether it was a combat log
- Events NukkitX doesn't have, like coarse movement and on-ground changes, so the trackers have something to listen to

{% include flow.html steps="Trackers::remember who caused what|Damage::damager to PhysicalInfo|Resolver chain::first match wins|Last damage::stored per victim|Death::TrackedPlayerDeathEvent" %}

## Resolving a death

<p class="meta">A sketch of the idea, not the production code.</p>

```text
on EntityDamageEvent(e):
    damager = entity_tracker.resolve(e.damager) ?? block_tracker.resolve(e.damager)
    last_damage[e.victim] = resolve(e.cause, e.victim, damager)

fn resolve(cause, victim, damager):
    if not tracked(victim): return NullDamageInfo        # observers
    for r in [fall, fire, potion, explosion, falling_block, generic]:   # order matters
        if info = r.resolve(cause, victim, damager): return info

on PlayerDeathEvent(e):
    info = last_damage[e.victim] ?? resolve(e.victim.last_damage_cause) ?? Generic(CUSTOM)
    fire(TrackedPlayerDeathEvent(e, e.victim, info, combat_log = is_combat_log(e)))
```

## Why it matters

Kill credit, kill feeds and stats all depend on knowing who actually caused a death, and Bedrock players deserved the same answer Java players got.

---
title: Making game server writes safe to retry
short: Retry-safe writes
description: Fixing player progress and XP being counted twice when a CubeCraft game server retried a write, with write IDs recorded atomically in Redis.
where: Ziax · CubeCraft and Rocket
period: 2026
started: "2026"
rank: 8
kind: backend
group: ziax
order: 2
stack: [Java, Quarkus, gRPC, Redis, Lua]
---

## The problem

Game servers send a steady stream of writes to Rocket, like progress and XP. When one times out, the server does the sensible thing and sends it again. But a timeout doesn't mean the first write failed. Sometimes it landed and only the response got lost, so the retry counted it a second time. Players got XP they didn't earn, or progress jumped ahead.

## What I built

- Every write carries an ID the game server picks once and reuses on every retry
- A Redis Lua script checks for that ID, applies the write, and records the ID with a TTL in one atomic step, so two copies arriving at once can't both slip through
- A repeat of a write it has already seen gets the original result back instead of being applied again

{% include flow.html steps="Game server::write with ID w-123|Rocket::forwards to the script|Redis Lua::seen w-123?|First time::apply, record ID with TTL|Seen before::return the stored result" caption="One round trip, atomic in Redis, so a retry inside the dedupe window can't double count." %}

## The idea in pseudocode

<p class="meta">A sketch of the idea, not the production code.</p>

```text
-- runs inside Redis, atomically
function apply_once(write_id, key, delta, ttl):
    existing = GET "write:" .. write_id
    if existing then                          -- a missing key comes back as false
        return existing                      -- a retry: same answer, no change
    end
    new_value = INCRBY key delta
    SET "write:" .. write_id new_value EX ttl
    return new_value
```

<p class="meta">A sketch of the idea, not the production code.</p>

```text
// the game server side
id = new_write_id()
retry(max = 3, on = Timeout):
    rocket.add_xp(player, amount, write_id = id)   // same id every attempt
```

## Why it matters

Retrying is the right call on a flaky network, and now it's safe. Inside the dedupe window, game servers can retry a timed-out write without counting it twice, and nobody has to guess whether it went through.

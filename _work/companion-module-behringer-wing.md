---
title: Controlling Behringer WING mixers from Bitfocus Companion
short: Behringer WING control module
description: An overhaul of the Bitfocus Companion module for Behringer WING digital mixers, so a Stream Deck can read and control the console over OSC.
where: Goodlettsville Pentecostal Church · Production, open source
period: 2023 – 2024
started: "2023"
rank: 21
kind: production
stats:
  - {value: "100", label: "console channels, buses, DCAs and groups tracked"}
  - {value: "8", label: "schema sections parsed"}
  - {value: "22", label: "commits in the overhaul"}
group: church
order: 2
languages: [TypeScript]
repo: https://github.com/AustinLMayes/companion-module-behringer-wing
stack: [TypeScript, Node.js, OSC, Bitfocus Companion]
links:
  - label: The overhaul on GitHub (v3 branch)
    url: https://github.com/AustinLMayes/companion-module-behringer-wing/tree/v3
---

## The problem

I spend a lot of time around live sound and lighting. Bitfocus Companion turns a Stream Deck into a control surface for show gear, and the existing module for the Behringer WING covered only a fixed set of controls. Anything beyond them meant opening the console.

## What I built

- A new parser for the mixer's data, covering inputs and outputs, channels, aux, buses, mains, matrices, DCAs and mute groups, keeping track of where each value lives on the console
- Companion variables created on the fly from what the mixer reports, instead of a hand-written list
- Actions and feedbacks built on the same model, with sensible defaults for every dropdown
- Connecting to the console, asking it what it has, and polling it so Companion stays in sync

## Talking to the console

{% include flow.html steps="Handshake::send /? on UDP 2223|Console replies::on /*|Queue gets::names, mutes, faders, 10 every 500 ms|Subscribe::/*S, renewed every 7 s|Live::variables and feedbacks update" %}

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn connect(host):
    socket = udp.bind(10024 + random())               # several instances can run at once
    send(host, 2223, "/?")
    await reply_on("/*", timeout = 10s) or retry_later()

    for section in [ch 1..40, aux 1..8, bus 1..16, main 1..4, mtx 1..8, dca 1..16, mgrp 1..8]:
        for field in [name, mute, fdr]:
            queue.push("/" + section + "/" + field)    # a path with no args is a get
    every 500ms: send(queue.take(10))                  # faster floods drop replies

    when queue.empty:
        every 7s: send("/*S")                          # the subscription lapses, so renew it
```

## Why it matters

The console knows what it has. Asking it, instead of hard-coding a list, means new controls show up without anyone updating the module.

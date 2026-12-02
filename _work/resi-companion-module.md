---
title: Running a church live stream from a Stream Deck
short: Resi stream control
description: A Bitfocus Companion module in TypeScript that shows Resi streaming encoder status on Stream Deck buttons and starts or stops the stream, using Resi's web API.
where: Goodlettsville Pentecostal Church · Production
period: 2024 – 2026
started: "2024"
rank: 22
kind: production
group: church
order: 3
languages: [TypeScript]
repo: https://github.com/AustinLMayes/companion-module-resi-web
stack: [TypeScript, Node.js, Bitfocus Companion, REST]
links:
  - label: companion-module-resi-web on GitHub
    url: https://github.com/AustinLMayes/companion-module-resi-web
---

## The problem

The church streams every service through Resi. Starting and checking the stream meant opening Resi's website on a separate screen, while everything else in the booth runs from Stream Decks through Bitfocus Companion.

## What I built

- A Companion module that signs in to Resi, finds the church's encoders, and shows each one's live status on a button
- Start and stop actions that pick the stream profile and encoder profile, so going live is one button press
- Status that refreshes itself, fetching again whenever an encoder's last update is more than 20 seconds old, and signing in again when the session expires

Resi doesn't publish this API. It's the one their own web app uses, so the module's README warns it can change without notice.

{% include flow.html steps="Sign in::token for the session|Who am I::customer ID|Poll::encoder status|Button::live, idle or error|Action::start or stop" %}

## The status loop

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn ensure_token():
    if token == null or token.expires_at < now():
        token = post("/api/v3/auth/token", credentials)        # sent as X-Bearer, not Bearer
        customer = get("/api_v2.svc/users/me").customerId

fn statuses():
    if cache.empty or cache.any(e -> now() - e.lastUpdate > 20s):
        ensure_token()
        cache = get("/api/v3/customers/" + customer + "/encoders/status?wide=true")
    return cache

fn start(encoder, stream_profile, encoder_profile):
    ensure_token()
    patch("/api_v2.svc/encoders/" + encoder.id,
          {requestedStatus: "start", streamProfile: stream_profile, encoderProfile: encoder_profile})
```

## Why it matters

Going live sits next to the rest of the service controls, and whoever's running the booth can see at a glance whether the stream is actually up.

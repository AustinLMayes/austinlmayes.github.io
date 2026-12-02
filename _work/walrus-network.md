---
title: Co-founding Walrus Network and building its tech
short: Walrus Network
description: As co-founder and CTO of a Minecraft network, I built its Java game platform, a GraphQL API on Rails, its proxy, and its Kubernetes setup on GKE.
where: Walrus Network LLC · Co-Founder and CTO
period: Sep 2019 – Dec 2019
started: "2019"
rank: 16
kind: leadership
group: earlier
order: 1
stack: [Java, Maven, Bukkit, BungeeCord, Ruby, Ruby on Rails, GraphQL, PostgreSQL, Redis, Kubernetes, Google Kubernetes Engine, Docker, GitLab CI]
links:
  - label: Glymur, the proxy
    url: https://github.com/WalrusNetwork/Glymur
  - label: Intake, the command library
    url: https://github.com/WalrusNetwork/Intake
  - label: MC-Bridge, the server bootstrapper
    url: https://github.com/WalrusNetwork/MC-Bridge
---

## The problem

A new Minecraft network needs everything at once: the games, the backend they talk to, an admin panel, the proxy players connect through, and somewhere to run it all that doesn't cost a fortune when nobody's online. As the technical co-founder, all of that was mine to build.

## What I built

- The network's game platform as a multi-module Java project on Maven, for Bukkit and BungeeCord, shipped in Docker through GitLab CI
- A GraphQL API on Ruby on Rails with PostgreSQL and Redis, plus an admin panel on top of it
- A Ruby Kubernetes controller that created game server clusters on demand on Google Kubernetes Engine
- Glymur, our fork of the BungeeCord proxy, with messages personalized per player and player search scoped to what each viewer can see
- Intake, our command library, with translated errors, fuzzy player search, fallback commands, and support for BungeeCord and Discord as well as game servers
- MC-Bridge, the Ruby entrypoint for every server container. It layers the base files, the server's own files and each plugin's config (with inheritance between configs), then fills in environment variables across every config file

{% include flow.html steps="Container starts::MC-Bridge|Base + server files::copied in|Plugins::config with parent inheritance|Env::substituted into every config|Server::boots" caption="How MC-Bridge turns one image into any server on the network." %}

## Loading a plugin's config

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn load_plugin(plugin, server):
    config = load_yaml(server.config_for(plugin)) ?? load_yaml(base.config_for(plugin))
    if config == null:
        delete(server.plugins / plugin.jar)          # no config means the plugin isn't wanted
        return
    while config.parent:
        config = deep_merge(load_yaml(config.parent), config)
    copy(plugin.jar, server.plugins)
    write(server.plugins / plugin.name / "config.yml", config)

after all plugins:
    for file in server.glob("**/*.{yml,yaml,json,properties}"):
        Env.substitute(file)
```

## What I took from it

It was the first time I ran game servers on Kubernetes, which is a lot of what I do now.

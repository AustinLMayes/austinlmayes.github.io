---
title: "ZiaxUtils: everyday ops scripts"
short: ZiaxUtils
description: A set of Ruby scripts I wrote to turn the repetitive parts of my day into one command each.
where: Personal project
period: 2022 – present
started: "2022"
rank: 27
kind: ai
group: own
order: 5
languages: [Ruby]
stack: [Ruby, Rake, Kubernetes]
private_note: The ZiaxUtils repository is private, so there's no public link.
---

## The problem

Running a platform means doing the same small things many times a day. None of it is hard, but it adds up and it's easy to get slightly wrong.

## What I built

A Rake-based toolbox where each of those chores is one command, with the details remembered so I don't have to look them up.

## The shape of a chore

{% include flow.html steps="One command::e.g. a database port-forward|Look up::cluster, namespace, pod|Run::kubectl or ssh with the right flags|Done::with the details I'd otherwise forget" %}

<p class="meta">A sketch of the idea, not the production code.</p>

```text
task "dbs:forward", [:name] do |args|
  db = DATABASES.fetch(args.name)                  # cluster, namespace, service, port
  sh "kubectl --context #{db.cluster} -n #{db.namespace} " \
     "port-forward svc/#{db.service} #{db.local_port}:#{db.port}"
end
```

## Why it matters

Once a chore is one command, I stop getting it slightly wrong.

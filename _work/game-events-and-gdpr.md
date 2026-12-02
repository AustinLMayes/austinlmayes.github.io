---
title: The event lake and GDPR retention
short: Event lake and GDPR retention
description: Bringing more of CubeCraft's game events into the raw event lake on Kafka, Spark and Apache Doris, and expiring user events after about three months for GDPR.
where: Ziax · CubeCraft and Rocket
period: 2024 – 2026
started: "2024"
rank: 7
kind: data
stats:
  - {value: "3.5B+", label: "rows in the Apache Doris analytics store"}
  - {value: "~3 months", label: "retention for user events"}
group: ziax
order: 5
stack: [Apache Kafka, Apache Spark, Apache Doris, MySQL, Kubernetes]
---

## The problem

To know how players actually use what we ship, the team needs the events behind it, landed somewhere they can query. Some important events weren't making it in, some aggregations were quietly losing data, and anything tied to a player has to go away on time to stay within GDPR.

## What I built

- Pipelines from Kafka and MySQL into Spark jobs that write into Apache Doris, where the team queries them
- Game-creation, chat and stat-change events brought into the raw event lake, stamped with event time rather than arrival time
- The Spark event processor now reports the aggregations it had been silently dropping on null values, instead of losing them
- User events expire automatically after about three months, for GDPR retention

{% include flow.html steps="Game servers::emit events|Kafka::topics per event type|Spark::parse, stamp event time, aggregate|Apache Doris::raw lake + reports|Retention::user events expire at ~3 months" %}

## Two of the fixes in pseudocode

<p class="meta">A sketch of the idea, not the production code.</p>

```text
# event time, not arrival time
for record in kafka.batch(topic):
    event = parse(record)
    event.ts = event.payload.occurred_at ?? record.timestamp
    lake.append(event)

# don't silently drop what can't be aggregated
for group in events.group_by(key):
    if group.has_null(key_fields):
        dropped.count(group.event_type)     # reported, not swallowed
        continue
    aggregates.write(summarize(group))
report.include(dropped)
```

## Why it matters

Analytics are only as good as what makes it into them. More of the game is visible now, the gaps are reported instead of hidden, and player data leaves on schedule.

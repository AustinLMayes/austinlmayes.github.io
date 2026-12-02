---
title: The Spark job alert that paged nothing
short: The Spark job alert that paged nothing
description: A Spark job failed all 8 of its daily runs for a week and nobody was paged. Why, and how I rewrote the alerts to fire on real failures and clear on their own.
where: Ziax · CubeCraft and Rocket
period: 2026
started: "2026"
rank: 5
kind: platform
stats:
  - {value: "8 of 8", label: "daily runs failed for a week with no page, before the fix"}
group: ziax
order: 3
stack: [Apache Spark, Kubernetes, Prometheus, PromQL, Grafana, Apache Doris]
---

## The problem

CubeCraft's analytics run as Spark jobs on Kubernetes. The alert for them keyed on failed driver pods. A failed driver pod sticks around until the operator reaps it, so one bad run kept the alert firing for hours. It got noisy enough that it was muted.

Meanwhile one Spark app failed all 8 of its daily runs over a week, and nobody got paged.

## What I built

- Alert rules keyed on each app's liveness instead of on leftover pods, so an alert clears on the next good run
- A replay of the new expression against the failure window, to confirm it caught exactly that app and nothing else
- A related fix: Apache Doris write-lock timeouts were tripping the Spark apps' failure threshold and shutting them down. I left those tasks to Spark's own retries, counted them in the failure report, and added the end reason to every task-failure alert

{% include flow.html steps="Run fails::driver pod stays Failed|Old rule::count of failed pods > 0|Fires for hours::until the pod is reaped|Muted::real failures page nobody" caption="Before: the alert keyed on something that latched." %}

{% include flow.html steps="Each app::last success time|New rule::no success within its schedule|Fires::only for an app that's actually down|Clears::on the next good run" caption="After: the alert keys on liveness, so it fires and clears on its own." %}

## The rule, in spirit

<p class="meta">A sketch of the idea, not the production code.</p>

```text
# before: latches until cleanup
alert SparkJobFailed
  if count(driver_pods{phase="Failed"}) > 0

# after: per app, based on when it last worked
alert SparkAppNotSucceeding
  if time() - last_success_timestamp{app} > expected_interval{app} * 2
  for 15m
  labels: app, end_reason
```

## What I took from it

A muted alert is worse than no alert, because everyone assumes it's still watching. If an alert doesn't clear on its own, people will mute it.

---
title: Planning Center snippets, ProPresenter cleanup and LED loops
short: Planning and presentation tools
description: "Small church production tools: reusable snippets for Planning Center plans, bulk cleanup for a ProPresenter library, and looping video for LED pixel mapping."
where: Goodlettsville Pentecostal Church · Production
period: 2024 – present
started: "2024"
rank: 25
kind: production
stats:
  - {value: "~750", label: "songs in the ProPresenter library"}
group: church
order: 4
languages: [Ruby, Python]
stack: [Ruby, Python, Planning Center API, ProPresenter, Obsidian Onyx]
links:
  - label: PCOSnippets on GitHub
    url: https://github.com/AustinLMayes/PCOSnippets
  - label: ProPresUtils on GitHub
    url: https://github.com/AustinLMayes/ProPresUtils
---

## What's here

- **PCOSnippets.** Planning Center only has templates for whole plans. This saves a run of plan items, like the block before a service starts, as a snippet and inserts it at any position in another plan
- **ProPresUtils.** The ProPresenter library holds about 750 songs. These tools extract and import arrangements, pull text out of presentations, work with playlists, and clean presentations up in bulk: CCLI details from the file name, cut transitions on slides with text, "Visual" and "Spacer" slides, and cleared arrangements
- **pixelloops.** Generates grayscale video that loops seamlessly, for LED pixel mapping in Obsidian Onyx, with an option to invert intensity

{% include flow.html steps="Plan A::pick the items to keep|grab_snippet::save them as JSON|Plan B::choose a position|insert_snippet::post the items in order" caption="How a Planning Center snippet moves between plans." %}

## Inserting a snippet

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn grab_snippet(plan, item_ids):
    items = pco.get(plan.items).filter(i -> i.id in item_ids)
    save_json(snippet_id, items.map(i -> {title, item_type, length, description}))

fn insert_snippet(snippet_id, service_type, plan, top = false):
    items = load_json(snippet_id)
    position = top ? 0 : plan.items.count
    for item in items:
        pco.post(plan.items, item, sequence = position)
        position += 1
```

## Why it matters

Volunteers run most of a Sunday. The less they have to set up by hand, the more they can pay attention to the service itself.

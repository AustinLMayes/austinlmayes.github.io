---
title: Turning Planning Center service plans into lighting cues
short: Planning Center to lighting cues
description: Ruby tooling that reads a church's Planning Center service plan and builds the Obsidian Onyx lighting cue list and Companion button pages for that Sunday.
where: Goodlettsville Pentecostal Church · Production
period: 2023 – present
started: "2023"
rank: 13
kind: production
stats:
  - {value: "1,969", label: "service plans in Planning Center since 2014"}
  - {value: "635", label: "Sunday morning services"}
  - {value: "319", label: "songs in the library"}
  - {value: "~16", label: "items on a typical Sunday plan"}
group: church
order: 1
languages: [Ruby]
repo: https://github.com/AustinLMayes/GPC
stack: [Ruby, Planning Center API, Obsidian Onyx, SQL Server, Bitfocus Companion, Rake]
links:
  - label: GPC tools on GitHub
    url: https://github.com/AustinLMayes/GPC
  - label: Onyx, the Ruby gem over the Onyx database
    url: https://github.com/AustinLMayes/Onyx
---

## The problem

Every Sunday's service is planned in Planning Center: the songs, the order, the transitions. Lighting was built by hand from that plan each week, one cue at a time, and the Stream Deck pages that drive ProPresenter had to be lined up with it too.

## What I built

- A plan reader that pulls the next service from the Planning Center API, with each item's song, arrangement, key and notes, and works out when each item starts
- A converter that turns the plan into a show: each song becomes a cue named for the song, each header starts a section, and every cue gets macros for the stage look, haze, house level and the matching ProPresenter item
- An import into the Obsidian Onyx console's database, through a small Ruby gem I wrote over its SQL Server tables, plus generated Companion button pages
- A `service.json` in between, so a plan can be tweaked by hand before it goes to the console
- A helper that renames multitrack recordings using the channel names from a Behringer WING snapshot

{% include flow.html steps="Planning Center::next plan and its items|Convert::songs to cues, headers to sections|service.json::hand-editable|Onyx database::cue list imported|Companion::button pages written" %}

## Building the run sheet

<p class="meta">A sketch of the idea, not the production code.</p>

```text
fn plan_run_sheet(service_type, plan):
    items = pco.get(plan.items, include = [song, arrangement, key, item_notes])
    clock = -sum(i.length for i in items if i.service_position == "pre")
    sheet = []
    for item in items.sort_by(sequence):
        row = {title: item.title, starts_at: clock, length: item.length}
        if item.type == "song":
            row.arrangement = item.arrangement.name
            row.key = item.key.starting_key
        sheet.append(row)
        clock += item.length
    return sheet

fn to_show(sheet):
    for row in sheet where row.position == "during":
        case row.type:
            "header" -> show.start_section(row.title)
            "song"   -> show.cue(row.title + " - " + row.author, macros = look_for(row))
            else     -> show.cue(row.title)
```

## Twelve years of plans

I pulled these from the church's Planning Center account in December 2026, read-only and with no information about people.

- 1,969 plans across 13 service types, going back to September 2014
- 635 Sunday morning services, 52 or 53 every full year since 2015
- About 16 items and 2.5 songs on a typical Sunday morning, closer to 18 items over the last year
- 319 songs in the library, 161 of them used in the last year, with 401 arrangements between them
- The most-played Sunday morning songs: Our God Reigns and Glorious Day, 32 times each, then Won't Stop Now (31) and Greater Things (30)

## Why it matters

The show is built straight from the plan instead of by hand, and the lights, the slides and the buttons all come from the same source, so they can't disagree.

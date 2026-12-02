---
title: Early projects, from 2013 on
short: Early projects
description: "Where it started: a Rails site for a Minecraft map community, a plugin utility library, a map-config generator, and a converter to Atlas XML."
where: Personal and open source
period: 2013 – 2017
started: "2013"
rank: 29
kind: oss
stats:
  - {value: "2013", label: "first commit on GitHub"}
group: oss
order: 7
languages: [Java, Ruby]
stack: [Java, Bukkit, WorldEdit, Ruby on Rails, HAML, Capistrano]
links:
  - label: Commons on GitHub
    url: https://github.com/NJayDevelopment/Commons
  - label: YAMLBuddy on GitHub
    url: https://github.com/AustinLMayes/YAMLBuddy
  - label: LegacyConverter on GitHub
    url: https://github.com/AustinLMayes/LegacyConverter
---

## What's here

- **The Altitude website (2014).** A Ruby on Rails site with HAML views, deployed with Capistrano and Unicorn, for a Minecraft map-making community. I worked on the shop page, the staff page, typeahead search and deploys. It's private, so there's no link
- **Commons (2015).** A multi-module Java library for Bukkit plugins: JSON chat messages, NMS helpers, a debugging service, countdowns, and action and boss bars. Its countdowns are the ancestor of the ones in [Compendium](/work/compendium/)
- **YAMLBuddy (2015–2016).** A plugin that turns WorldEdit regions and player inventories into ready-to-use config for LifeBoat games, with a menu for picking which inventory to export
- **LegacyConverter (2017).** Converts old Avicore YAML maps into [Atlas](/work/atlas/) XML: regions (cuboid, cylinder, sphere, point, joins), loadouts, teams and general settings

{% include flow.html steps="Old Avicore YAML|Converters::regions, loadouts, teams|Atlas XML::ready for the new engine" caption="LegacyConverter, which moved old maps onto Atlas." %}

<p class="meta">A sketch of the idea, not the production code.</p>

```text
for map in legacy_maps:
    yml = load_yaml(map)
    xml = <map>
    for converter in [GeneralConverter, TeamConverter, RegionConverter, LoadoutConverter]:
        xml.append(converter.convert(yml))
    write(map.dir + "/map.xml", xml)
```

## Why it matters

Most of what I do now started here: shared libraries instead of copy-paste, tools that turn one format into another, and sites that need deploying.

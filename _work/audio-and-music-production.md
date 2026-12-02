---
title: Audio, music and podcast production at GPC
short: Audio, music and podcast production
description: "14 years of church audio, since 2012. Producing, recording and mixing the Between Sundays podcast, and mixing and production on every GPC Worship single."
where: Goodlettsville Pentecostal Church · Audio and production
period: 2012 – present
started: "2012"
rank: 12
kind: production
stats:
  - {value: "14 years", label: "of audio and production, since 2012"}
  - {value: "93", label: "Between Sundays episodes since 2023"}
  - {value: "~80 hours", label: "of podcast audio"}
  - {value: "4", label: "GPC Worship singles"}
group: church
order: 0
languages: [Python, Ruby]
stack: [Pro Tools, PTSL, Python, Behringer WING, Dante, Aviom, Shure Wireless Workbench, Multitracks.com]
links:
  - label: Between Sundays on Apple Podcasts
    url: https://podcasts.apple.com/us/podcast/between-sundays/id1669762018
  - label: The GPC Worship singles
    url: https://www.gvillepc.com/pages/gpc-worship
  - label: My mixing and mastering portfolio on YouTube
    url: https://www.youtube.com/playlist?list=PLL9x8EHxx1XMOOyP0nEdH2Cumhwwc7mvy
---

## 14 years behind the board

I've worked on audio and production at my church since 2012, from live sound on a Sunday to producing our podcast and the studio work on our releases.

## Between Sundays, the podcast

I produce, record and mix *Between Sundays*, the church's leadership podcast with Executive Pastor Billy Haley and Senior Pastor Tim Zuniga. It's been running every other week since February 2023: 93 episodes and about 80 hours so far, with a 5.0 rating from 49 reviews on Apple Podcasts.

<ul class="albums albums-one">
  <li>
    <a href="https://podcasts.apple.com/us/podcast/between-sundays/id1669762018"><img src="/assets/images/audio/between-sundays.jpg" alt="Cover art for the Between Sundays podcast with Billy Haley and Tim Zuniga" width="480" height="480" loading="lazy" decoding="async"></a>
    <p class="album-title"><a href="https://podcasts.apple.com/us/podcast/between-sundays/id1669762018">Between Sundays</a></p>
    <p class="album-meta">93 episodes · Feb 2023 – present</p>
  </li>
</ul>

## The GPC Worship singles

I did assistant mixing and pre- and post-production on every GPC Worship single, all released in 2023.

<ul class="albums">
  <li>
    <a href="https://music.apple.com/us/album/i-am-not-alone-feat-jeremy-daigle-billy-haley/1688505441"><img src="/assets/images/singles/i-am-not-alone.jpg" alt="Cover art for I Am Not Alone by GPC Worship" width="480" height="480" loading="lazy" decoding="async"></a>
    <p class="album-title"><a href="https://music.apple.com/us/album/i-am-not-alone-feat-jeremy-daigle-billy-haley/1688505441">I Am Not Alone</a></p>
    <p class="album-meta">feat. Jeremy Daigle & Billy Haley · <time datetime="2023-06-23">June 23, 2023</time></p>
  </li>
  <li>
    <a href="https://music.apple.com/us/album/shout-out-his-name-feat-jeremy-daigle-lauren-haley/1698112987"><img src="/assets/images/singles/shout-out-his-name.jpg" alt="Cover art for Shout Out His Name by GPC Worship" width="480" height="480" loading="lazy" decoding="async"></a>
    <p class="album-title"><a href="https://music.apple.com/us/album/shout-out-his-name-feat-jeremy-daigle-lauren-haley/1698112987">Shout Out His Name</a></p>
    <p class="album-meta">feat. Jeremy Daigle & Lauren Haley · <time datetime="2023-07-28">July 28, 2023</time></p>
  </li>
  <li>
    <a href="https://music.apple.com/us/album/wonder-of-the-cross-feat-jeremy-daigle/1698138987"><img src="/assets/images/singles/wonder-of-the-cross.jpg" alt="Cover art for Wonder of the Cross by GPC Worship" width="480" height="480" loading="lazy" decoding="async"></a>
    <p class="album-title"><a href="https://music.apple.com/us/album/wonder-of-the-cross-feat-jeremy-daigle/1698138987">Wonder of the Cross</a></p>
    <p class="album-meta">feat. Jeremy Daigle · <time datetime="2023-08-25">August 25, 2023</time></p>
  </li>
  <li>
    <a href="https://music.apple.com/us/album/king-of-kings-feat-jeremy-daigle/1707268939"><img src="/assets/images/singles/king-of-kings.jpg" alt="Cover art for King of Kings by GPC Worship" width="480" height="480" loading="lazy" decoding="async"></a>
    <p class="album-title"><a href="https://music.apple.com/us/album/king-of-kings-feat-jeremy-daigle/1707268939">King of Kings</a></p>
    <p class="album-meta">feat. Jeremy Daigle · <time datetime="2023-09-22">September 22, 2023</time></p>
  </li>
</ul>

On a Sunday I'm around the live side too: a Behringer WING console, Aviom personal mixers, Dante, Shure wireless and Multitracks.com playback.

**I'm open to audio and production work as well as engineering roles,** whether that's producing, recording, mixing, editing, session prep or post-production, for music or podcasts. [Get in touch](/contact/).

## Tools I built for it

Session prep is a lot of repetitive clicking, so I script it.

- Python scripts over Pro Tools' scripting API (PTSL) that spot every clip on the selected tracks back to its original timestamp, delete tracks with no clips, and delete tracks whose longest clip is too short to be a real take
- A Ruby script that renames a session's multitrack recordings using the channel names from a Behringer WING snapshot, so every track comes in labeled
- The [WING Companion module](/work/companion-module-behringer-wing/), so the console can be driven from a Stream Deck

{% include flow.html steps="Recording::multitracks off the WING|Rename::channel names from the snapshot|Pro Tools::spot clips to timestamp|Clean up::drop empty and short tracks|Mix::ready to start" caption="How a session gets from the recorder to ready to mix." %}

## Spotting clips back to their timestamps

<p class="meta">A sketch of the idea, not the production code.</p>

```text
client = ptsl.Client(company = "austin", app = "ptspot")      # public-tier access

fn all_clips():
    clips, offset = [], 0
    loop:
        page = run(GetClipList, limit = 250, offset = offset).clip_list   # key is clip_list, not clips
        clips += page
        if len(page) < 250: break        # the "total" field is this page's count, not the grand total
        offset += 250
    return clips

for track in selected_tracks():
    for clip in clips_on(track):
        spot(clip, at = clip.original_timestamp)
```

## Why it matters

Engineering and audio aren't separate things for me. The same habit of scripting the boring part means more of a session goes to listening.

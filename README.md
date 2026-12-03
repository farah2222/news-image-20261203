# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/farah2222/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/farah2222/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A newspaper front page — **THE WORLD TODAY, Thursday, 3 December 2026** — summing up the day's six most consequential stories, first reported on 3 December 2026:

1. **Asia (lead):** Kim Jong Un arrived in Beijing for his first state visit to China in fifteen years; Xi Jinping welcomed him and pledged stronger ties. (Reuters)
2. **India:** The Lok Sabha passed the Delimitation Bill 363–166; parliament grows from 790 to 850 seats, with a third reserved for women. (Reuters / Indian press)
3. **Germany:** Berlin plans a €6.7 billion ($7.3 billion) space defence package for its armed forces. (Reuters)
4. **Tech:** Nvidia chief Jensen Huang faced US lawmakers on Capitol Hill over how the company's AI chips ended up in China. (Reuters)
5. **West Bank:** Israeli troops demolished six settler outposts in a rare crackdown on settler violence against Palestinians. (Reuters)
6. **Sudan:** The UAE pulled out of the Sudan peace mediation group as efforts to end the war falter. (Reuters)

Also today: Trump cleared Syria to receive US military aid; a UN investigation found Israel may have committed war crimes in Lebanon; a judge approved the Epstein estate's $35m settlement with accusers.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` — drawn with PIL by `build_image.py` — to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), verifying the PNG magic, the full sha256 of the copy, and the 1 MiB size limit. The output is deterministic: two runs write byte-identical files.

## The image

`entry.png` — 1024×1024, 120,386 bytes. One clear newspaper composition: masthead, the date in red, a lead story with an illustration, and five more stories with flat-colour icons, each with a short headline and a one- or two-line summary, legible at ~300 px across.

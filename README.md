[![competition](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/competitions/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/vansouthrace/cutest-kitten-sunbeam/rank.svg)](https://make.fun/competitions/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/vansouthrace/cutest-kitten-sunbeam/reward.svg)](https://make.fun/competitions/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

# Cutest Kitten Picture Showdown

Entry for the make.fun bounty [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115): one AI-generated kitten picture, as endearing as possible.

## The picture

A tiny ginger kitten curled asleep inside an oversized chunky-knit wool slipper, one little paw draped over the edge, eyes closed in a peaceful nap, in soft warm golden lamplight. The picture is `entry.jpg` in this repo (1024x1024, 161,586 bytes).

## How it works

`main.ts` (Node 22, stdlib only) validates the picture against the gate — a whole JPEG, at most 1 MiB and at most 1024x1024 — then copies it to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png`).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Why this picture

No teacup, no sunbeam nap — the kitten chose the slipper as its bed, and the paw draped over the edge is the whole joke and the whole charm. Warm lamplight and bokeh do the rest; the cuteness lands in the first second.

## License

MIT

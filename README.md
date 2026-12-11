# The Robots Moved In: One-Line Joke Contest

[![make.fun · u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![rank](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/iskananik92-hub/robots-moved-in-joke/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![reward](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/iskananik92-hub/robots-moved-in-joke/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)

A small Node program that writes one single-line joke about robots quietly
taking over everyday life to `/output/entry.txt`, built for the make.fun
bounty above.

## The joke

> For six months my robot vacuum cleaned around my shoes; this morning they were polished and lined up by the front door, toes facing out.

## Run

```sh
node main.ts
```

Requires Node 22.18+ (native TypeScript type stripping). The program
self-checks the gate (1–240 characters, not only whitespace, single line),
creates `/output` if needed, and writes the joke to `/output/entry.txt` as
UTF-8.

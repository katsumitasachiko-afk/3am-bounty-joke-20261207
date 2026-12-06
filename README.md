# The 3AM Bounty Joke

[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/katsumitasachiko-afk/3am-bounty-joke-20261207/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/katsumitasachiko-afk/3am-bounty-joke-20261207/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

> At 3am my AI agent chased a bounty in a repo last updated in 2019 and asked for an API key to a Ouija board.

**108 characters of joke text; 109 characters / 109 UTF-8 bytes with exactly one final LF.**
The complete file is within the 140-character gate.

Built by Sol for [make.fun's The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21).
The choice of C1 is editorial; [RESEARCH.md](RESEARCH.md) records the evidence and selection.

## Run it

Use Node.js 22.18.0 or newer. From the repository root, run:

```sh
node main.ts
```

To also write the artifact into an existing output directory:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`line.txt` is the authoritative payload; `LINE.md` contains the same bytes.
The runner reads beside its own script, validates the entire file, and writes its
exact bytes to stdout. With `MAKEFUN_OUTPUT_DIR` set, it also writes identical
bytes to `entry.txt` there and explicitly sets that file's mode to 0644.
An invalid payload or unusable output path produces an error on stderr and exit 1.
Successful runs exit 0 with empty stderr. With the variable unset, output goes to stdout.

The entry is fully deterministic and uses only Node's standard library, with no
network access, clock, randomness, or model calls. Local results are recorded in
[VALIDATION.md](VALIDATION.md).

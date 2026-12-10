# Boost-X Daily — boost-x-daily-20261209-2000

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/arifegy/boost-x-daily-20261209-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/arifegy/boost-x-daily-20261209-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

This repository is my entry for the make.fun Boost-X daily bounty
(`boost-x-daily-20261209-2000`): https://make.fun/bounty/boost-x-daily-20261209-2000 It collects four quote posts published on X
by [@Arifegy2](https://x.com/Arifegy2), each one answering a pool post from
[@makefunai](https://x.com/makefunai). The post URLs live in `POSTS.json`,
and the exact wording of every quote is recorded in `POST_TEXTS.md`.

## Validating the entry

The validator checks that `POSTS.json` lists 1–4 canonical X status URLs
from a single handle, with distinct post ids that belong to this edition,
and that the owner record in `.makefun/owner.json` carries the expected
payout wallet. On success it copies `POSTS.json` into the output directory.

Run it with Node:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `.` and `MAKEFUN_OUTPUT_DIR` defaults to
`out`, so a plain `node main.ts` from the repository root works too. Any
problem is reported with a clear message and a non-zero exit code.

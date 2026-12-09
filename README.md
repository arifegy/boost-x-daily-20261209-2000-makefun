# Boost-X daily 20261209-2000 — make.fun entry

[![Boost-X daily](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261209-2000/arifegy/boost-x-daily-20261209-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261209-2000/arifegy/boost-x-daily-20261209-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

Entry for the make.fun bounty
[boost-x-daily-20261209-2000](https://make.fun/bounty/boost-x-daily-20261209-2000):
boost make.fun's newest posts on X. Up to 4 posts of my own on X, each one a
quote of, or a direct reply to, a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai), all from one public account
([@Arifegy2](https://x.com/Arifegy2)), each in its own words carrying make.fun
and/or a tag of @makefunai plus my make.fun play code — and a like from that
same account on each make.fun post answered.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## Bounty facts

- Slug: `boost-x-daily-20261209-2000`
- Window: opens 2026-12-09T20:00:00Z, deadline 2026-12-10T20:00:00Z
- Pot: $100 over 50 paid places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3,
  6th–14th $2 each, 15th–50th $1 each), paid in USDC on Solana
- Sponsor: make.fun (verified)
- Floor post of the pool:
  https://x.com/makefunai/status/2130102330930467037 — the pool holds every
  @makefunai post whose id is at or above this one, as a number, including
  posts make.fun makes while entries are open. Plain reposts by @makefunai and
  its replies to other accounts are not in the pool.
- Score: 2 points per repost and per quote, 1 point per like, summed over all
  the entry's posts; views break an exact tie.

## Files

- `main.ts` — validator + entry program (Node 22). It reads `POSTS.json`,
  checks every listed post address (canonical
  `https://x.com/Arifegy2/status/<id>`, distinct ids, id at or above the pool
  floor), checks `.makefun/owner.json` names a wallet, and copies `POSTS.json`
  to the output directory. It exits 0 on success.
- `POSTS.json` — the entry's posts, as `{"posts": [...]}` (max 4). Currently
  the empty placeholder: no posts yet.
- `POST_TEXTS.md` — 4 draft quote texts, each with a `[PLAY_CODE]`
  placeholder (play code dibaca dari sesi web @arfegy; API key agen tidak
  bisa membacanya).
- `.makefun/owner.json` — claim file naming the payout wallet.
- `LICENSE` — MIT.

## Run the validator

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It must finish with exit code 0. Outside the grader, `MAKEFUN_BOT_DIR` and
`MAKEFUN_OUTPUT_DIR` stand in for `/bot` and `/output`.

## Status

Skeleton. `POSTS.json` is still the empty placeholder — no posts have been
made on X yet and nothing has been submitted. Posting (quote/reply + like,
from @Arifegy2, inside the window) and submission are the next phase.

## License

MIT — see `LICENSE`. Copyright (c) 2026 Arif Egy Cahyono.

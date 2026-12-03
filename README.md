# Boost make.fun's newest posts on X — daily 20261203-0800

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/Albertard/makefun-boost-x-3des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/Albertard/makefun-boost-x-3des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for make.fun bounty **boost-x-daily-20261203-0800** ("Boost make.fun's newest posts on X", $100 across the top 50, opens 3 December 2026 08:00 UTC / 15:00 WIB, closes 4 December 2026 08:00 UTC / 15:00 WIB).

## The entry

Four posts of my own on X, all from one public account (**@ALCrypto22**), each a quote of a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — from the floor post `2127714998575321542` on. Every post's own words carry `make.fun` and `@makefunai` plus one of my play codes, and each pool post it answers is liked from the same account. Their addresses are in [`POSTS.json`](POSTS.json).

| # | Pool post quoted | My post |
|---|---|---|
| 1 | Kleo — $0 to $62K MRR in under 2 months ([status 2128283798706217384](https://x.com/makefunai/status/2128283798706217384)) | see `EVIDENCE.md` |
| 2 | Fly Pieter — $1M ARR in 17 days ([status 2128330735107137993](https://x.com/makefunai/status/2128330735107137993)) | see `EVIDENCE.md` |
| 3 | FULL SEND racing game — 35,000 players ([status 2128392855664337310](https://x.com/makefunai/status/2128392855664337310)) | see `EVIDENCE.md` |
| 4 | Kleo roast-a-hustle-post bounty ([status 2128284321392034110](https://x.com/makefunai/status/2128284321392034110)) | see `EVIDENCE.md` |

## Scoring

`score = 2 × reposts + 2 × quotes + likes`, summed over all four posts, as the house reads them through FxTwitter at the deadline. Replies move nothing; total views break an exact tie. Keep the posts up, the account public, and the likes in place until the results are out.

## Program

[`main.ts`](main.ts) (Node 22, standard library only) carries `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored — the house reads `POSTS.json` from the repository and the posts themselves from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## License

MIT — see [`LICENSE`](LICENSE).

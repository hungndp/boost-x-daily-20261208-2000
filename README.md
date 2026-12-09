# Boost make.fun's newest posts on X — 2026-12-08

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/hungndp/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/hungndp/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000)
($100, top 50) on [make.fun](https://make.fun).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is [@makefunai](https://x.com/makefunai).

## The entry

Two quote posts by [@justalilgabby](https://x.com/justalilgabby), each quoting a
different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai),
each in its own words with make.fun and the play code
`makefun-nettle-squirrel-soybean` in its text, and the same account liking each
make.fun post it answers:

1. https://x.com/justalilgabby/status/2130605759746715975 — quotes the floor post https://x.com/makefunai/status/2129903139817922825
2. https://x.com/justalilgabby/status/2130712161127453126 — quotes pool post https://x.com/makefunai/status/2130624765668794682

The posts are listed in [`POSTS.json`](POSTS.json). Places go by the score:
2 points for each repost and each quote and 1 point for each like of all the
posts, added up.

## How it runs

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks the list holds 1–4 valid X status addresses with no
duplicates, and copies it byte for byte to `/output/POSTS.json`, exiting 0.
Nothing the program writes is scored: the house reads `POSTS.json` from this
repository and the posts themselves from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

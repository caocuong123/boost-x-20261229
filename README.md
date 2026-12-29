# Boost X Daily 2026-12-29

[![make.fun](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261229-2000/caocuong123/boost-x-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261229-2000/caocuong123/boost-x-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Entry for the make.fun Boost X Daily competition
[boost-x-daily-20261229-2000](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000),
play code `makefun-delta-cobalt-plume`. One post has been published so
far for this period and is listed in `POSTS.json`.

The program is a deterministic Node 22 script using only the standard
library, with no network calls. It reads `POSTS.json` next to
`main.ts` — an object holding a `posts` array of X post URLs — and
writes `posts.txt` (the post count on the first line, then one URL per
line) only into the directory named by `MAKEFUN_OUTPUT_DIR` or passed
as `argv[2]`, creating that directory if needed. It never writes into
the repository directory, so it runs fine from a read-only checkout.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
```

<sub>Entered on make.fun ref=7vgn15c5 utm_campaign=boost-x-daily-20261229-2000</sub>

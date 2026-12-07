# Boost make.fun's Newest Posts on X

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/riniprinces/boost-x-daily-20261207-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/riniprinces/boost-x-daily-20261207-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100, top 50
share the pot). Four quote posts from @riniprinceskura on X, each quoting a
different @makefunai post and carrying @makefunai, make.fun and the play code
`makefun-foxglove-badger-amber`, with a like on each @makefunai post answered.
The four post URLs are listed in `POSTS.json`; `main.ts` copies that list to
the graded output directory so the submitted entry matches exactly what was
posted.

## Run it

```sh
node main.ts
```

This reads `POSTS.json` next to `main.ts` and writes the same JSON to
`$MAKEFUN_OUTPUT_DIR` (or `/output` when unset) as `entry.txt`.

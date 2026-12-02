# Pitch a Game in One Line

[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![make.fun rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ydhikaaa/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![make.fun reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ydhikaaa/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for make.fun's "Pitch a Game in One Line" bounty: a tiny Node
program whose whole job is to write a single one-line game pitch to
`/output/entry.txt`.

The pitch:

> GRAVITY DEBT: You are a moon repossessed to pay Earth's debts — slingshot stolen asteroids past the collectors to buy back your orbit.

A physics game about orbital debt collection: you play a moon that has
been repossessed, flinging stolen asteroids past the collectors on
slingshot trajectories to earn back your own orbit.

## Run

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`). The
program checks its own output against the 1–140 character gate before
writing and verifies the written file byte-for-byte afterwards.

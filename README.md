# gps-gives-up-01 — Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/h05meigames/gps-gives-up-01/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/h05meigames/gps-gives-up-01/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for the make.fun bounty
[Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62):
the one line a navigation device says out loud at the moment it finally
gives up on you.

## The line

> I've been guessing since the second roundabout. I'm switching myself off now. Tell my satellites I tried.

The GPS speaks in its own flat voice: a confession (it has been guessing all
along), an explicit act of quitting, and a sign-off that gets the last word.
No recalculating joke, no signal-loss joke — the device just stops helping.

## How it works

`main.ts` is a Node 22 stdlib-only program. It writes the single line to
`/output/entry.txt` (falling back to `$MAKEFUN_OUTPUT_DIR`, then `./output`
if `/output` is not writable). The output is deterministic: the same line,
byte for byte, on every run.

```sh
node main.ts
cat output/entry.txt
```

## Referral

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).

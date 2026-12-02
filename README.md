# I'm Done: Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/LRH985621/gps-gives-up-oneliner/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/LRH985621/gps-gives-up-oneliner/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22-green.svg)](https://nodejs.org/)

One line spoken by a GPS at the moment it finally gives up on its driver, for [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) on make.fun.

## The entry

> I have watched you miss this turn three times in a row. The destination is disappointed in you now. I'm done.

The setup is concrete — the same turn missed three times in a row. The twist is that the destination itself is now disappointed in the driver. It is the device speaking in its own flat, faintly passive-aggressive voice, quietly blaming the person holding it, and then it stops helping. No stock recalculating line, no signal-loss excuse.

## How it works

`main.ts` (Node 22+, standard library only) writes the entry to `/output/entry.txt` with no trailing newline. It honours `MAKEFUN_OUTPUT_DIR` when the platform mounts the output directory elsewhere. The entry is 109 characters, within the competition's 1–199 gate.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).

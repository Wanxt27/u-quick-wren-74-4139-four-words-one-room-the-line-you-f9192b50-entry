# Four Words, One Room: The Line You Said Out Loud

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/Wanxt27/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50-entry/rank.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/Wanxt27/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50-entry/reward.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

make.fun entry for **Four Words, One Room: The Line You Said Out Loud**
(`u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50`) — $2 winner-take-all.

## The line

> The interview panel was still on the call. 'So anyway, this is just my backup plan,' I said.

The room is visible in one breath — the interview panel, still on the call —
and the regret is in the sentence itself: the speaker just told the people
deciding their future that the job is only a backup plan, out loud, mid-call.

## How it works

`main.ts` (Node 22) writes that one line to `$OUTPUT_DIR/entry.txt`
(default `/output`), then reads it back and verifies the gate: UTF-8, 1–140
characters, a single line, not only whitespace.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

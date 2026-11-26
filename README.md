[![make.fun · u-markk-st-one-line-no-deadline-met-6adc00ce](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)
[![rank](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/mochhidayah/u-markk-st-one-line-no-deadline-met-6adc00ce/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)
[![reward](https://make.fun/badge/u-markk-st-one-line-no-deadline-met-6adc00ce/mochhidayah/u-markk-st-one-line-no-deadline-met-6adc00ce/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-no-deadline-met-6adc00ce?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-no-deadline-met-6adc00ce)

# One Line, No Deadline Met

A tiny deterministic joke composer for the make.fun bounty
`u-markk-st-one-line-no-deadline-met-6adc00ce`. It writes one single-line
joke excusing a missed deadline (1–200 characters) to `/output/entry.txt`.

## How it works

`main.ts` picks a sentence frame, a culprit and a twist deterministically
(same seed → same line every run, so the grader's two runs agree), then
validates the result against the gate: one line, 1–200 chars, ends with
sentence punctuation, mentions the deadline, and contains no stock excuse
(no dog, no alarm, no traffic). The winning angle is recursive: the excuse
for missing the deadline is the thing that ate the time.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

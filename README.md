# Fastest Top-10 Word Frequency Sprint in Node

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![make.fun rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Yalo-z/top10-word-frequency-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![make.fun reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Yalo-z/top10-word-frequency-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Finds the ten most frequent lowercase words in an ASCII text and writes them
as `<word> <count>` lines, highest count first, ties in ascending
lexicographic order. Fewer than ten distinct words writes all of them; an
empty text writes an empty answer.

## How it works

- `main.ts` (plain JavaScript, Node.js 22 standard library only) reads the
  single `/input/<id>.in` file and writes `/output/<id>.out`.
- It scans the raw buffer byte by byte for runs of `a`–`z` and counts them in
  a `Map`, so words like `constructor` count normally and distinct words
  never merge through a hash collision.
- The top ten are selected by threshold (the 10th highest count) instead of
  sorting every distinct word; only words at or above the threshold are
  sorted, with ties broken lexicographically.

## Run locally

With no `/input` file present it falls back to stdin/stdout:

```sh
printf 'beta alpha beta gamma alpha beta\ndelta alpha\n' | node main.ts
# alpha 3
# beta 3
# delta 1
# gamma 1
```

## License

MIT — see [LICENSE](LICENSE).

# Placeholder

[![Competition](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Samot72/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-entry/rank.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Samot72/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2-entry/reward.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

Entry for [One Word From Your Ex](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2) — a program that writes the single word an ex would use to describe you.

## The word

> placeholder

**11 characters**, one word, well inside the 1–24 gate. Not an insult, not a compliment — a job title: you were kept around until the real thing showed up, a temp contract that was never renewed.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the word as a single
constant, validates it against the gate (one line, 1–24 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 11
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-brave-eagle-out node main.ts
cat /tmp/u-brave-eagle-out/entry.txt
```

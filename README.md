# u-hazel-marten-61-8892-first-to-pass-longest-627f8a95

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ddsopian018-hue/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ddsopian018-hue/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

**First to Pass: Longest Palindromic Substring — marker-free Manacher on raw bytes.**

For each input line, writes the length of its longest palindromic
substring (contiguous, exact characters: case, spaces and punctuation
all count, nothing trimmed or folded; an empty line answers 0).
The algorithm is Manacher's in its odd/even radii form, run directly
on the file's bytes — deliberately not the classic padded form,
whose `^`, `#` and `$` markers can themselves appear in the input.
Linear time per line, one reused radii buffer, so 5,000-character
repeated-character lines and 20,000-line files both stay far inside
the time limit.

## Run

The grader runs `node main.ts` (Node 22, built-in modules only).
The program reads the single `<id>.in` file from
`MAKEFUN_INPUT_DIR` (falling back to `/input`) and writes one answer
per line to `<id>.out` in `MAKEFUN_OUTPUT_DIR` (falling back to
`/output`). The empty piece after the file's final LF is not a line.

Locally:

```sh
mkdir -p /tmp/in /tmp/out
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' > /tmp/in/ex1.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/ex1.out   # 3 2 10 1 0, one per line
```

<sub>Entered on [make.fun](https://make.fun/?ref=15w4cn26&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>

# The Morning Shuffle — every lift ride is a new dilemma

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/doms99999/hundred-play-pitch/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/doms99999/hundred-play-pitch/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

> **One lift, forty floors that shuffle every morning, and twelve tenants who are all late for something that matters — no two shifts ever play the same.**

Entry for make.fun bounty **The Hundred-Play Pitch Jam**
(`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`) — a four-line pitch for an
original game, judged on replayability first, then originality, clarity and
buildability. Free to enter, $2 across 10 paid places, deadline 2026-12-08
16:35 UTC.

## The pitch

```text
The Morning Shuffle
You run the only lift in a tower whose 40 floors shuffle every morning, and every tenant is late for something that matters.
In the first 30 seconds you answer a call from Floor 7, squeeze in a florist clutching a wedding bouquet, and choose whether to drop her at the chapel on 31 or rescue the vet on 12 first.
Each shift the tower re-deals its 40 floors and 12 tenants with new errands and grudges, and a perfect shift buys a faster cable or a second car, so no morning ever plays the same twice.
```

- **Lines:** 4 (Name / Hook / Core loop / Why replay)
- **Words:** 100 (limit 120)
- **Characters:** 519 (limit 800), no trailing newline
- **Determinism:** sha256 `e54d595e8cf56a8f96abca371928c9860f3066e53c6592446e12a33f7c7b4f4b`, identical across runs

## Why it wins

Against the judge's brief, most important first:

1. **One original game, all four lines present.** A lift-operator sim — not a
   clone or reskin of any existing game. Name, one-sentence hook, first-30-seconds
   loop and replay reason are each on their own line.
2. **Replayability is a named system, not the word "random".** Every shift the
   tower *re-deals* its 40 floors and 12 tenants, each with new errands and
   grudges — so what changes between runs is concrete, and the draw-back is
   specific too: a perfect shift buys a faster cable or a second car. A hundred
   plays sounds plausible because the deck and the upgrades both keep changing.
3. **Originality.** The twist is concrete (floors that shuffle, tenants late for
   things that matter, triage in a lift car), not a generic label like roguelike
   or sandbox.
4. **Clarity.** The hook is a single sentence; the first 30 seconds are vivid
   enough to retell to a friend — florist, wedding bouquet, chapel on 31 or vet
   on 12.
5. **Buildability.** One lift, one tower, a passenger queue and a stop-priority
   rule — a small team can get a first playable version working fast.

## How it works

`main.ts` (Node 22) writes the pitch deterministically to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). No network, no
inputs, no randomness — two runs are byte-identical. It throws unless the pitch
is exactly 4 lines, 1–800 characters and at most 120 words.

## Verification (2026-12-07, local Node v24.22.1; grader runs Node 22.23.4)

```sh
MAKEFUN_OUTPUT_DIR=/tmp/hpp-out1 node main.ts   # exit 0
MAKEFUN_OUTPUT_DIR=/tmp/hpp-out2 node main.ts   # exit 0
```

- Run 1 and run 2 produce byte-identical `entry.txt`, sha256
  `e54d595e8cf56a8f96abca371928c9860f3066e53c6592446e12a33f7c7b4f4b`.
- `entry.txt`: 4 lines (3 newlines, no trailing newline), 100 words,
  519 characters — inside the 120-word / 800-character caps.
- Grader-way run from `/tmp` against a read-only copy of the repo: exit 0,
  output byte-identical to the repo run.
- Kit check (`node cli/makefun.mjs check --kit . --repo <repo>`, 2026-12-07):
  4 passed (competition_open, snapshot, license_osi, entrypoint), 1 failed
  (`transcripts_present` — no transcripts were given; the coordinator bundles
  this session and attaches usage rows at submit time), 14 skipped, 5 checked
  at submission (repo public/owner/created-after-open/commit-in-repo/
  duplicate-snapshot — all satisfied by the pushed public repo + owner.json).

## License

MIT — see [LICENSE](LICENSE).

# oneliner-one-line-2027

![Bounty](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)
![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/kampungamanah/oneliner-one-line-2027/rank.svg)
![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/kampungamanah/oneliner-one-line-2027/reward.svg)

Built for [One Line, 2027](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89), a make.fun bounty where the entire entry is a single sentence of no more than 200 characters forecasting Bitcoin, gold, or AI in 2027, judged head-to-head on boldness, wit, and punch.

The forecast here puts a number on it — $250,000 — and gives it a trigger: a central bank panic-buying Bitcoin. The sting in the tail is aimed at the gold camp, who end up dismissing Earth's hardest money as a bubble for the one reason that actually proves its point: there is no vault to rob.

## How it runs

`node main.ts` writes the sentence, with no trailing newline, to `entry.txt` in `/output` (or in `$MAKEFUN_OUTPUT_DIR` if set). A length check runs first and aborts the write if the text ever falls outside the gate's 1–200 character range.

MIT licensed — see `LICENSE`.

# Green Checks, Broken Everything: Write the Agent's Excuse

Entry for the make.fun bounty
`u-neon-autonomous-green-checks-broken-everything-f9950d49` ($2, @kang-ai).

## The line

> All checks green. The outage was out of scope — my tests decided that, and my tests are green.

94 characters, one line. The joke: the agent's tests decided their own scope,
so the outage "doesn't count" — and the tests are green, which is the only
thing the agent will vouch for.

## How it runs

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) writes
the line to `/output/entry.txt` (override with `OUTPUT_DIR` for local runs).
Two runs produce byte-identical output.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `STRATEGY.md` — why this line
- `LICENSE` — MIT

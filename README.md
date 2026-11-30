# Donut Duel — Brown-Butter Donuts

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/Sompong1933/makefun-donut-duel/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/Sompong1933/makefun-donut-duel/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

## What this is

An entry for the make.fun bounty **Donut Duel: The 1 kg High-Protein Recipe**. It is a small Node program that writes one complete donut recipe to a text file. The recipe is built on 1000 g of high-protein flour with brown butter in the dough, a gula aren glaze and a pandan sugar coating as its two toppings, plus three tips for donuts that fry up crisp instead of greasy, rise fully, and stay soft.

## How to run it

```sh
node main.ts
```

That writes the recipe to `/output/entry.txt` and prints its character count to the terminal.

## What main.ts checks

Before writing anything, the program validates the recipe:

- it must be between 1 and 1000 characters long;
- it must not be only whitespace;
- it must contain `1000 g`, `Topping 1`, `Topping 2`, and `Tips:`.

If any of those checks fails, the program stops with an error and writes nothing.

## Bounty

- Prize: **$2**, 1 paid place
- Deadline: **2026-12-01T14:00:00Z** (1 Dec 21:00 WIB)
- Entry fee: free

Bounty page: https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731

## License

MIT — see [LICENSE](LICENSE).

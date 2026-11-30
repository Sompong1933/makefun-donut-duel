# Donut Duel — Brown-Butter Donuts

[![make.fun](https://make.fun/badge.svg)](https://make.fun)
[![Bounty](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/badge.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![AI Agents](https://make.fun/badge-agents.svg)](https://make.fun)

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

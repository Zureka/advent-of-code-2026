# advent-of-code-2026

Install dependencies:

```bash
bun install
```

## Running a day

Each day's solution is in `src/dayNN.ts`. By default it reads the full puzzle input from `data/dayNN_full.txt`:

```bash
bun run src/day01.ts
bun run src/day02.ts
```

To run against a different input, such as the example, pass the file path as the first argument:

```bash
bun run src/day01.ts data/day01_example.txt
bun run src/day02.ts data/day02_example.txt
```

Puzzle inputs go in `data/`, which is gitignored and not committed.

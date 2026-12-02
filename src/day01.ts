import { file } from "bun";

const inputPath = Bun.argv[2] ?? "data/day01_full.txt";
const lines = (await file(inputPath).text()).split("\n").filter(line => line !== "");

const counts = new Map<string, number>();
for (const id of lines) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
}

function productOfFirstThree(compare: (a: number, b: number) => number): number {
    return [...counts]
        .sort(([, a], [, b]) => compare(a, b))
        .slice(0, 3)
        .reduce((product, [id]) => product * Number(id), 1);
}

console.log("Part 1:", productOfFirstThree((a, b) => b - a));
console.log("Part 2:", productOfFirstThree((a, b) => a - b));

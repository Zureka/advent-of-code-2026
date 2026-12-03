import { file } from "bun";

const inputPath = Bun.argv[2] ?? "data/day03_full.txt";
const lines = (await file(inputPath).text())
  .split("\n")
  .filter((line) => line !== "");
const treePositions: number[][] = [];

lines.forEach((line, i) => {
  line.split("").forEach((cell, j) => {
    if (cell === "#") {
      treePositions.push([i, j]);
    }
  });
});

function isTree(row: number, col: number) {
  return lines[row]?.[col] === "#";
}

// Part 1
let squareCount = 0;
for (const [row, col] of treePositions as [number, number][]) {
  const maxSide = Math.min(
    lines.length - 1 - row,
    lines[row]!.length - 1 - col,
  );

  for (let side = 1; side <= maxSide; side++) {
    if (
      isTree(row, col + side) &&
      isTree(row + side, col) &&
      isTree(row + side, col + side)
    ) {
      squareCount++;
    }
  }
}
console.log("Part 1:", squareCount);

// Part 2
squareCount = 0;
for (const [row, col] of treePositions as [number, number][]) {
  const maxRight = Math.min(
    lines.length - 1 - row,
    lines[row]!.length - 1 - col,
  );

  for (let right = 1; right <= maxRight; right++) {
    const maxDown = Math.min(lines.length - 1 - row - right, col);

    for (let down = 0; down <= maxDown; down++) {
      if (
        isTree(row + down, col + right) &&
        isTree(row + down + right, col + right - down) &&
        isTree(row + right, col - down)
      ) {
        squareCount++;
      }
    }
  }
}

console.log("Part 2:", squareCount);

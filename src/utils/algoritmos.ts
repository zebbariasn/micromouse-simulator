import { Position, Cell } from "../types";
import { MAZE_SIZE } from "./laberinto";

export const getNeighbors = (pos: Position): Position[] => {
  return [
    { x: pos.x, y: pos.y - 1 }, // north
    { x: pos.x, y: pos.y + 1 }, // south
    { x: pos.x + 1, y: pos.y }, // east
    { x: pos.x - 1, y: pos.y }, // west
  ];
};

export const isValidMove = (
  memory: Map<string, Cell>,
  x: number,
  y: number,
): boolean => {
  if (x < 0 || x >= MAZE_SIZE || y < 0 || y >= MAZE_SIZE) return false;
  const cell = memory.get(`${x},${y}`);
  return cell?.type !== "wall";
};

export const bfs = (
  memory: Map<string, Cell>,
  start: Position,
  goal: Position,
): Position[] => {
  const queue: Position[] = [start];
  const visited = new Set<string>();
  const parent = new Map<string, Position>();

  visited.add(`${start.x},${start.y}`);

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current.x === goal.x && current.y === goal.y) {
      // Reconstruct path
      const path: Position[] = [];
      let node: Position | undefined = current;
      while (node) {
        path.unshift(node);
        const key = `${node.x},${node.y}`;
        const parentNode = parent.get(key);
        node = parentNode;
      }
      return path;
    }

    const neighbors = getNeighbors(current);
    for (const neighbor of neighbors) {
      const key = `${neighbor.x},${neighbor.y}`;
      if (!visited.has(key) && isValidMove(memory, neighbor.x, neighbor.y)) {
        visited.add(key);
        parent.set(key, current);
        queue.push(neighbor);
      }
    }
  }

  return [];
};

export const manhattanDistance = (a: Position, b: Position): number => {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
};

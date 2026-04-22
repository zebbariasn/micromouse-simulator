import { Cell, Position } from "../types";

export const MAZE_SIZE = 12;

export const createDefaultMaze = (): boolean[][] => {
  const maze = Array(MAZE_SIZE)
    .fill(null)
    .map(() => Array(MAZE_SIZE).fill(false));

  // Solo bordes, sin paredes internas
  for (let i = 0; i < MAZE_SIZE; i++) {
    maze[0][i] = true;
    maze[MAZE_SIZE - 1][i] = true;
    maze[i][0] = true;
    maze[i][MAZE_SIZE - 1] = true;
  }

  return maze;
};

export const START_POSITION = { x: 1, y: 1 };
export const GOAL_POSITION = { x: MAZE_SIZE - 2, y: MAZE_SIZE - 2 };

export const isWall = (maze: boolean[][], x: number, y: number): boolean => {
  if (x < 0 || x >= MAZE_SIZE || y < 0 || y >= MAZE_SIZE) return true;
  return maze[x][y];
};

export const initializeMemory = (): Map<
  string,
  { type: string; visited: boolean }
> => {
  const memory = new Map();
  for (let i = 0; i < MAZE_SIZE; i++) {
    for (let j = 0; j < MAZE_SIZE; j++) {
      memory.set(`${i},${j}`, {
        type: "unknown",
        visited: false,
      });
    }
  }
  memory.set(`${START_POSITION.x},${START_POSITION.y}`, {
    type: "start",
    visited: true,
  });
  return memory;
};

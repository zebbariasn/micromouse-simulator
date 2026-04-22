import { Cell, Position } from "../types";

export const MAZE_SIZE = 12;

// Predefined maze (walls = true, paths = false)
export const createDefaultMaze = (): boolean[][] => {
  const maze = Array(MAZE_SIZE)
    .fill(null)
    .map(() => Array(MAZE_SIZE).fill(false));

  // Add border walls
  for (let i = 0; i < MAZE_SIZE; i++) {
    maze[0][i] = true;
    maze[MAZE_SIZE - 1][i] = true;
    maze[i][0] = true;
    maze[i][MAZE_SIZE - 1] = true;
  }

  // Add internal walls (custom maze)
  // Horizontal walls
  for (let i = 2; i < MAZE_SIZE - 2; i += 3) {
    for (let j = 2; j < MAZE_SIZE - 2; j++) {
      maze[i][j] = true;
    }
  }

  // Vertical walls
  for (let i = 2; i < MAZE_SIZE - 2; i++) {
    for (let j = 2; j < MAZE_SIZE - 2; j += 3) {
      maze[i][j] = true;
    }
  }

  // Clear start and goal areas
  maze[1][1] = false;
  maze[MAZE_SIZE - 2][MAZE_SIZE - 2] = false;

  return maze;
};

export const START_POSITION: Position = { x: 1, y: 1 };
export const GOAL_POSITION: Position = { x: MAZE_SIZE - 2, y: MAZE_SIZE - 2 };

export const isWall = (maze: boolean[][], x: number, y: number): boolean => {
  if (x < 0 || x >= MAZE_SIZE || y < 0 || y >= MAZE_SIZE) return true;
  return maze[x][y];
};

export const initializeMemory = (): Map<string, Cell> => {
  const memory = new Map();
  for (let i = 0; i < MAZE_SIZE; i++) {
    for (let j = 0; j < MAZE_SIZE; j++) {
      memory.set(`${i},${j}`, {
        type: "unknown",
        visited: false,
      });
    }
  }
  // Mark start position as known
  memory.set(`${START_POSITION.x},${START_POSITION.y}`, {
    type: "start",
    visited: true,
  });
  return memory;
};

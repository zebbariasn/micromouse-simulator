import { useState, useCallback, useRef, useEffect } from "react";
import { Position, Direction, Phase } from "../types";
import {
  MAZE_SIZE,
  createDefaultMaze,
  START_POSITION,
  GOAL_POSITION,
  isWall,
  initializeMemory,
} from "../utils/laberinto";

export const useRobotSimulator = () => {
  const [maze] = useState(createDefaultMaze());
  const [memory, setMemory] = useState(initializeMemory());
  const [position, setPosition] = useState<Position>(START_POSITION);
  const [phase, setPhase] = useState<Phase>("exploring");
  const [steps, setSteps] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  // Simple right-hand rule
  const getNextMove = useCallback(
    (
      pos: Position,
      currentDirection: Direction,
    ): { newPos: Position; newDir: Direction } => {
      // Order to try: right, forward, left, backward
      const directions = [
        {
          dir: "east" as Direction,
          dx: 1,
          dy: 0,
          right: "south",
          left: "north",
        },
        {
          dir: "south" as Direction,
          dx: 0,
          dy: 1,
          right: "west",
          left: "east",
        },
        {
          dir: "west" as Direction,
          dx: -1,
          dy: 0,
          right: "north",
          left: "south",
        },
        {
          dir: "north" as Direction,
          dx: 0,
          dy: -1,
          right: "east",
          left: "west",
        },
      ];

      // Find current direction index
      const currentIndex = directions.findIndex(
        (d) => d.dir === currentDirection,
      );
      const right = directions[(currentIndex + 1) % 4];
      const forward = directions[currentIndex];
      const left = directions[(currentIndex + 3) % 4];

      // Try right
      let newX = pos.x + right.dx;
      let newY = pos.y + right.dy;
      if (!isWall(maze, newX, newY)) {
        return { newPos: { x: newX, y: newY }, newDir: right.dir };
      }

      // Try forward
      newX = pos.x + forward.dx;
      newY = pos.y + forward.dy;
      if (!isWall(maze, newX, newY)) {
        return { newPos: { x: newX, y: newY }, newDir: forward.dir };
      }

      // Try left
      newX = pos.x + left.dx;
      newY = pos.y + left.dy;
      if (!isWall(maze, newX, newY)) {
        return { newPos: { x: newX, y: newY }, newDir: left.dir };
      }

      // Go back
      const back = directions[(currentIndex + 2) % 4];
      return {
        newPos: { x: pos.x + back.dx, y: pos.y + back.dy },
        newDir: back.dir,
      };
    },
    [maze],
  );

  const updateMemoryFromPosition = useCallback(
    (pos: Position) => {
      setMemory((prev) => {
        const newMemory = new Map(prev);
        const key = `${pos.x},${pos.y}`;
        const cell = newMemory.get(key);
        if (cell && cell.type === "unknown") {
          newMemory.set(key, { type: "path", visited: true });
        } else if (cell) {
          newMemory.set(key, { ...cell, visited: true });
        }

        // Mark start and goal
        if (pos.x === START_POSITION.x && pos.y === START_POSITION.y) {
          newMemory.set(key, { type: "start", visited: true });
        }
        if (pos.x === GOAL_POSITION.x && pos.y === GOAL_POSITION.y) {
          newMemory.set(key, { type: "goal", visited: true });
        }

        // Update adjacent cells (sensors)
        const neighbors = [
          { x: pos.x + 1, y: pos.y, type: "east" },
          { x: pos.x - 1, y: pos.y, type: "west" },
          { x: pos.x, y: pos.y + 1, type: "south" },
          { x: pos.x, y: pos.y - 1, type: "north" },
        ];

        neighbors.forEach((neighbor) => {
          const neighborKey = `${neighbor.x},${neighbor.y}`;
          const neighborCell = newMemory.get(neighborKey);
          if (neighborCell && neighborCell.type === "unknown") {
            const isWallCell = isWall(maze, neighbor.x, neighbor.y);
            newMemory.set(neighborKey, {
              type: isWallCell ? "wall" : "path",
              visited: false,
            });
          }
        });

        return newMemory;
      });
    },
    [maze],
  );

  const moveRobot = useCallback(() => {
    setPosition((prevPos) => {
      const { newPos, newDir } = getNextMove(prevPos, "east");
      return newPos;
    });
    setSteps((s) => s + 1);
  }, [getNextMove]);

  const step = useCallback(() => {
    setPosition((prevPos) => {
      const { newPos, newDir } = getNextMove(prevPos, "east");
      updateMemoryFromPosition(newPos);
      return newPos;
    });
    setSteps((s) => s + 1);
  }, [getNextMove, updateMemoryFromPosition]);

  const startSimulation = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);

    intervalRef.current = window.setInterval(() => {
      setPosition((prevPos) => {
        if (prevPos.x === GOAL_POSITION.x && prevPos.y === GOAL_POSITION.y) {
          setIsRunning(false);
          if (intervalRef.current) clearInterval(intervalRef.current);
          return prevPos;
        }

        const { newPos, newDir } = getNextMove(prevPos, "east");
        updateMemoryFromPosition(newPos);
        setSteps((s) => s + 1);
        return newPos;
      });
    }, 200);
  }, [isRunning, getNextMove, updateMemoryFromPosition]);

  const stopSimulation = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const resetSimulation = useCallback(() => {
    stopSimulation();
    setMemory(initializeMemory());
    setPosition(START_POSITION);
    setPhase("exploring");
    setSteps(0);
  }, [stopSimulation]);

  const getDiscoveredCount = useCallback(() => {
    let count = 0;
    for (let i = 0; i < MAZE_SIZE; i++) {
      for (let j = 0; j < MAZE_SIZE; j++) {
        const cell = memory.get(`${i},${j}`);
        if (cell?.type !== "unknown") count++;
      }
    }
    return count;
  }, [memory]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    maze,
    memory,
    position: position,
    phase,
    steps,
    isRunning,
    discoveredCount: getDiscoveredCount(),
    startSimulation,
    stopSimulation,
    resetSimulation,
    startRace: () => {},
  };
};

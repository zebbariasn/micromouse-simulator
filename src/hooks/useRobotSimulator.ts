import { useState, useCallback, useRef, useEffect } from "react";
import { Position, Direction, SensorReadings, Phase } from "../types";
import {
  MAZE_SIZE,
  createDefaultMaze,
  START_POSITION,
  GOAL_POSITION,
  isWall,
  initializeMemory,
} from "../utils/laberinto";
import { bfs, isValidMove } from "../utils/algoritmos";

export const useRobotSimulator = () => {
  const [maze] = useState(createDefaultMaze());
  const [memory, setMemory] = useState(initializeMemory());
  const [position, setPosition] = useState<Position>(START_POSITION);
  const [direction, setDirection] = useState<Direction>("east");
  const [phase, setPhase] = useState<Phase>("exploring");
  const [steps, setSteps] = useState(0);
  const [optimalPath, setOptimalPath] = useState<Position[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number>();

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

  const readSensors = useCallback(
    (x: number, y: number): SensorReadings => {
      return {
        north: isWall(maze, x, y - 1),
        south: isWall(maze, x, y + 1),
        east: isWall(maze, x + 1, y),
        west: isWall(maze, x - 1, y),
      };
    },
    [maze],
  );

  const updateMemory = useCallback(
    (pos: Position, sensors: SensorReadings) => {
      const newMemory = new Map(memory);

      const directions: { dir: Direction; dx: number; dy: number }[] = [
        { dir: "north", dx: 0, dy: -1 },
        { dir: "south", dx: 0, dy: 1 },
        { dir: "east", dx: 1, dy: 0 },
        { dir: "west", dx: -1, dy: 0 },
      ];

      directions.forEach(({ dir, dx, dy }) => {
        const nx = pos.x + dx;
        const ny = pos.y + dy;
        const key = `${nx},${ny}`;
        const cell = newMemory.get(key);

        if (cell && cell.type === "unknown") {
          newMemory.set(key, {
            type: sensors[dir] ? "wall" : "path",
            visited: false,
          });
        }
      });

      // Mark current cell as visited
      const currentKey = `${pos.x},${pos.y}`;
      const currentCell = newMemory.get(currentKey);
      if (currentCell) {
        newMemory.set(currentKey, {
          ...currentCell,
          visited: true,
        });
      }

      setMemory(newMemory);
    },
    [memory],
  );

  const moveRobot = useCallback(
    (newPosition: Position) => {
      setPosition(newPosition);
      setSteps((prev) => prev + 1);

      // Check if reached goal
      if (
        newPosition.x === GOAL_POSITION.x &&
        newPosition.y === GOAL_POSITION.y
      ) {
        if (phase === "exploring") {
          // Goal found during exploration, calculate optimal path
          const path = bfs(memory, START_POSITION, GOAL_POSITION);
          setOptimalPath(path);
          setPhase("racing");
        } else if (phase === "racing") {
          setPhase("complete");
          setIsRunning(false);
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
      }
    },
    [phase, memory],
  );

  const rightHandRule = useCallback(
    (sensors: SensorReadings, currentDirection: Direction): Direction => {
      const order: Record<Direction, Direction[]> = {
        north: ["east", "north", "west", "south"],
        south: ["west", "south", "east", "north"],
        east: ["south", "east", "north", "west"],
        west: ["north", "west", "south", "east"],
      };

      for (const newDir of order[currentDirection]) {
        if (!sensors[newDir]) {
          return newDir;
        }
      }
      return currentDirection;
    },
    [],
  );

  const exploreStep = useCallback(() => {
    const sensors = readSensors(position.x, position.y);
    updateMemory(position, sensors);

    const newDirection = rightHandRule(sensors, direction);
    setDirection(newDirection);

    let newPosition = { ...position };
    switch (newDirection) {
      case "north":
        newPosition.y -= 1;
        break;
      case "south":
        newPosition.y += 1;
        break;
      case "east":
        newPosition.x += 1;
        break;
      case "west":
        newPosition.x -= 1;
        break;
    }

    moveRobot(newPosition);
  }, [
    position,
    direction,
    readSensors,
    updateMemory,
    rightHandRule,
    moveRobot,
  ]);

  const raceStep = useCallback(() => {
    if (optimalPath.length === 0) {
      const path = bfs(memory, position, GOAL_POSITION);
      setOptimalPath(path);
      return;
    }

    const nextPosition = optimalPath[0];
    if (!nextPosition) {
      setPhase("complete");
      setIsRunning(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Update direction based on movement
    if (nextPosition.x > position.x) setDirection("east");
    else if (nextPosition.x < position.x) setDirection("west");
    else if (nextPosition.y > position.y) setDirection("south");
    else if (nextPosition.y < position.y) setDirection("north");

    setOptimalPath((prev) => prev.slice(1));
    moveRobot(nextPosition);
  }, [optimalPath, position, memory, moveRobot]);

  const startSimulation = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);

    intervalRef.current = window.setInterval(() => {
      if (phase === "exploring") {
        exploreStep();
      } else if (phase === "racing") {
        raceStep();
      } else {
        setIsRunning(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }, 200);
  }, [phase, exploreStep, raceStep, isRunning]);

  const stopSimulation = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const resetSimulation = useCallback(() => {
    stopSimulation();
    setMemory(initializeMemory());
    setPosition(START_POSITION);
    setDirection("east");
    setPhase("exploring");
    setSteps(0);
    setOptimalPath([]);
  }, [stopSimulation]);

  const startRace = useCallback(() => {
    if (phase === "exploring") {
      const path = bfs(memory, position, GOAL_POSITION);
      setOptimalPath(path);
      setPhase("racing");
    }
  }, [phase, memory, position]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    maze,
    memory,
    position,
    direction,
    phase,
    steps,
    isRunning,
    discoveredCount: getDiscoveredCount(),
    startSimulation,
    stopSimulation,
    resetSimulation,
    startRace,
  };
};

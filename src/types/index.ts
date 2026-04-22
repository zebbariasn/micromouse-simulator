export type CellType = "wall" | "path" | "start" | "goal" | "unknown";
export type Direction = "north" | "south" | "east" | "west";
export type Phase = "exploring" | "racing" | "complete";

export interface Position {
  x: number;
  y: number;
}

export interface Cell {
  type: CellType;
  visited: boolean;
}

export interface SensorReadings {
  north: boolean;
  south: boolean;
  east: boolean;
  west: boolean;
}

export interface RobotState {
  position: Position;
  direction: Direction;
  memory: Map<string, Cell>;
  phase: Phase;
  steps: number;
  path: Position[];
  goalFound: boolean;
}

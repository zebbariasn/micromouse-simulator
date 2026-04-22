import React, { useRef, useEffect } from "react";
import { Position, Cell } from "../types";
import { MAZE_SIZE, GOAL_POSITION, START_POSITION } from "../utils/laberinto";

interface Props {
  maze?: boolean[][];
  memory?: Map<string, Cell>;
  position?: Position;
  showReal?: boolean;
  cellSize?: number;
}

const LaberintoCanvas: React.FC<Props> = ({
  maze,
  memory,
  position,
  showReal = true,
  cellSize = 35,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = MAZE_SIZE * cellSize;
    canvas.width = size;
    canvas.height = size;

    // Draw grid
    for (let i = 0; i < MAZE_SIZE; i++) {
      for (let j = 0; j < MAZE_SIZE; j++) {
        const x = i * cellSize;
        const y = j * cellSize;

        // Determine cell color
        let color = "#ffffff";

        if (showReal && maze) {
          // Show real maze
          if (maze[i][j]) {
            color = "#333333";
          } else if (i === START_POSITION.x && j === START_POSITION.y) {
            color = "#4ade80";
          } else if (i === GOAL_POSITION.x && j === GOAL_POSITION.y) {
            color = "#fbbf24";
          } else {
            color = "#f3f4f6";
          }
        } else if (memory) {
          // Show robot's memory
          const cell = memory.get(`${i},${j}`);
          if (!cell || cell.type === "unknown") {
            color = "#e5e7eb";
            ctx.fillStyle = color;
            ctx.fillRect(x, y, cellSize, cellSize);

            // Draw question mark
            ctx.fillStyle = "#9ca3af";
            ctx.font = `${cellSize * 0.6}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("?", x + cellSize / 2, y + cellSize / 2);
            continue;
          } else if (cell.type === "wall") {
            color = "#333333";
          } else if (cell.type === "start") {
            color = "#4ade80";
          } else if (cell.type === "goal") {
            color = "#fbbf24";
          } else if (cell.visited) {
            color = "#dbeafe";
          } else {
            color = "#f3f4f6";
          }
        }

        ctx.fillStyle = color;
        ctx.fillRect(x, y, cellSize, cellSize);

        // Draw grid lines
        ctx.strokeStyle = "#cbd5e1";
        ctx.strokeRect(x, y, cellSize, cellSize);
      }
    }

    // Draw robot
    if (position) {
      const x = position.x * cellSize;
      const y = position.y * cellSize;

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(
        x + cellSize / 2,
        y + cellSize / 2,
        cellSize * 0.3,
        0,
        2 * Math.PI,
      );
      ctx.fill();

      // Draw eyes to show direction (optional)
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(
        x + cellSize * 0.65,
        y + cellSize * 0.35,
        cellSize * 0.08,
        0,
        2 * Math.PI,
      );
      ctx.fill();
    }
  }, [maze, memory, position, showReal, cellSize]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-gray-300 rounded-lg shadow-md"
    />
  );
};

export default LaberintoCanvas;

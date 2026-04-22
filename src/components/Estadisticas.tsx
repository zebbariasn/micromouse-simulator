import React from "react";
import { Phase } from "../types";
import { MAZE_SIZE } from "../utils/laberinto";

interface Props {
  phase: Phase;
  steps: number;
  discoveredCount: number;
  isRunning: boolean;
}

const Estadisticas: React.FC<Props> = ({
  phase,
  steps,
  discoveredCount,
  isRunning,
}) => {
  const totalCells = MAZE_SIZE * MAZE_SIZE;
  const progress = (discoveredCount / totalCells) * 100;

  const getPhaseConfig = () => {
    switch (phase) {
      case "exploring":
        return {
          text: "🔍 EXPLORING",
          color: "from-blue-500 to-cyan-500",
          icon: "🔍",
        };
      case "racing":
        return {
          text: "🏁 RACING",
          color: "from-orange-500 to-red-500",
          icon: "⚡",
        };
      case "complete":
        return {
          text: "🎉 COMPLETE",
          color: "from-green-500 to-emerald-500",
          icon: "🏆",
        };
      default:
        return {
          text: "⚙️ READY",
          color: "from-gray-500 to-gray-600",
          icon: "⚙️",
        };
    }
  };

  const phaseConfig = getPhaseConfig();

  return (
    <div className="card-gradient rounded-2xl shadow-2xl overflow-hidden">
      <div className={`bg-gradient-to-r ${phaseConfig.color} px-4 py-3`}>
        <h3 className="text-white font-bold text-lg flex items-center justify-center gap-2">
          <span>{phaseConfig.icon}</span> {phaseConfig.text}
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-700 mb-2 font-medium">
            <span>🧠 Memory Discovered</span>
            <span className="font-mono">
              {discoveredCount}/{totalCells} cells
            </span>
          </div>
          <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1 text-right">
            {Math.round(progress)}% explored
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 text-center border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Total Steps
            </p>
            <p className="text-3xl font-bold text-gray-800 font-mono">
              {steps}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 text-center border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Status
            </p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <div
                className={`w-2 h-2 rounded-full ${isRunning ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
              ></div>
              <p className="text-lg font-semibold text-gray-800">
                {isRunning ? "RUNNING" : "IDLE"}
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="flex items-center gap-2 text-sm text-blue-800">
            <span>🎯</span>
            <span className="font-medium">Goal Position:</span>
            <span className="font-mono">
              ({MAZE_SIZE - 2}, {MAZE_SIZE - 2})
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-800 mt-1">
            <span>🏁</span>
            <span className="font-medium">Start Position:</span>
            <span className="font-mono">(1, 1)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;

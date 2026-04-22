import React from "react";
import { Phase } from "../types";

interface Props {
  phase: Phase;
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onRace: () => void;
}

const Controles: React.FC<Props> = ({
  phase,
  isRunning,
  onStart,
  onStop,
  onReset,
  onRace,
}) => {
  return (
    <div className="card-gradient rounded-2xl shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-gray-700 to-gray-800 px-4 py-3">
        <h3 className="text-white font-bold text-lg text-center">
          🎮 Control Panel
        </h3>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onStart}
            disabled={isRunning || phase === "complete"}
            className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl px-4 py-3 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>▶</span> START
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <button
            onClick={onStop}
            disabled={!isRunning}
            className="group relative overflow-hidden bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-xl px-4 py-3 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>⏸️</span> STOP
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <button
            onClick={onRace}
            disabled={phase !== "exploring" || isRunning}
            className="group relative overflow-hidden bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl px-4 py-3 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>🏁</span> RACE MODE
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <button
            onClick={onReset}
            className="group relative overflow-hidden bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl px-4 py-3 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>🔄</span> RESET
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
        <button
          onClick={() => {
            console.log("Manual move");
            // This will need to be connected to your hook
            window.dispatchEvent(new CustomEvent("manualMove"));
          }}
          className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg font-semibold"
        >
          🐭 MANUAL MOVE
        </button>
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-600 bg-gray-100 rounded-full px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-medium">Current Mode:</span>
            <span className="font-mono">
              {phase === "exploring" && "🤖 Exploration (Right-Hand Rule)"}
              {phase === "racing" && "⚡ Racing (Optimal Path)"}
              {phase === "complete" && "🎉 Mission Complete"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controles;

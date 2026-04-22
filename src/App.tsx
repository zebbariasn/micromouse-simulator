import React from "react";
import LaberintoCanvas from "./components/LaberintoCanvas";
import Estadisticas from "./components/Estadisticas";
import Controles from "./components/Controles";
import { useRobotSimulator } from "./hooks/useRobotSimulator";

function App() {
  const {
    maze,
    memory,
    position,
    phase,
    steps,
    isRunning,
    discoveredCount,
    startSimulation,
    stopSimulation,
    resetSimulation,
    startRace,
  } = useRobotSimulator();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header con efecto glass */}
        <div className="text-center mb-8">
          <div className="inline-block">
            <div className="glass-effect rounded-2xl px-8 py-4 mb-4">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                🐭 Micromouse Simulator
              </h1>
            </div>
          </div>
          <p className="text-gray-300 text-lg mt-2">
            Autonomous robot exploring and racing through a maze
          </p>
        </div>

        {/* Main Grid con cards mejoradas */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Real Maze Card */}
          <div className="card-gradient rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-[1.02] duration-300">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3">
              <h2 className="text-xl font-bold text-white text-center flex items-center justify-center gap-2">
                <span>🗺️</span> REAL MAZE
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                  GROUND TRUTH
                </span>
              </h2>
            </div>
            <div className="p-6 bg-white/90 flex justify-center">
              <LaberintoCanvas maze={maze} showReal={true} />
            </div>
            <div className="bg-gray-50 px-4 py-2 text-center">
              <p className="text-xs text-gray-600">
                🏛️ The actual maze layout (walls in dark gray)
              </p>
            </div>
          </div>

          {/* Robot's Memory Card */}
          <div className="card-gradient rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-[1.02] duration-300">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3">
              <h2 className="text-xl font-bold text-white text-center flex items-center justify-center gap-2">
                <span>🧠</span> ROBOT'S MEMORY
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                  KNNOWLEDGE
                </span>
              </h2>
            </div>
            <div className="p-6 bg-white/90 flex justify-center">
              <LaberintoCanvas
                memory={memory}
                position={position}
                showReal={false}
              />
            </div>
            <div className="bg-gray-50 px-4 py-2 text-center">
              <p className="text-xs text-gray-600">
                🤖 What the robot has discovered (? = unknown territory)
              </p>
            </div>
          </div>
        </div>

        {/* Stats and Controls Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Estadisticas
              phase={phase}
              steps={steps}
              discoveredCount={discoveredCount}
              isRunning={isRunning}
            />
          </div>
          <div className="lg:col-span-2">
            <Controles
              phase={phase}
              isRunning={isRunning}
              onStart={startSimulation}
              onStop={stopSimulation}
              onReset={resetSimulation}
              onRace={startRace}
            />
          </div>
        </div>

        {/* Instructions Panel mejorado */}
        <div className="mt-8 glass-effect rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <span>📖</span> How It Works
            </h3>
          </div>
          <div className="p-6 text-gray-200">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl mb-2">🔍</div>
                <h4 className="font-semibold text-white mb-1">
                  Phase 1: Exploration
                </h4>
                <p className="text-sm text-gray-300">
                  Robot explores maze using Right-Hand Rule, building its memory
                  map cell by cell
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="font-semibold text-white mb-1">
                  Phase 2: Racing
                </h4>
                <p className="text-sm text-gray-300">
                  Once goal is found, click "RACE MODE" to calculate optimal
                  path with BFS algorithm
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-semibold text-white mb-1">
                  Smart Navigation
                </h4>
                <p className="text-sm text-gray-300">
                  Watch how the robot takes the shortest path after learning the
                  maze layout
                </p>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-gray-400">
              💡 The robot starts with zero knowledge (all "?"), discovers walls
              through sensors, then races optimally
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

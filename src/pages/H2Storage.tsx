import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Gauge, Thermometer, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const H2Storage = () => {
  const { systemData, updateH2Storage } = useAppContext();
  const [pressure, setPressure] = useState(systemData.h2Storage.pressure);
  const [temperature, setTemperature] = useState(systemData.h2Storage.temperature);
  const [hydrogenLevel, setHydrogenLevel] = useState(systemData.h2Storage.hydrogenLevel);

  useEffect(() => {
    updateH2Storage(pressure, temperature, hydrogenLevel);
  }, [pressure, temperature, hydrogenLevel]);

  const isPressureWarning = pressure > 600;
  const isTempWarning = temperature > 80 || temperature < -10;
  const pressurePercentage = (pressure / 700) * 100;
  const levelPercentage = hydrogenLevel;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Database className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              H₂ Storage
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Hydrogen Storage Monitoring System</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Storage Parameters</h2>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Pressure: <span className="text-purple-400 font-bold">{pressure} bar</span>
              </label>
              <input
                type="range"
                min="0"
                max="700"
                value={pressure}
                onChange={(e) => setPressure(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 bar</span>
                <span>700 bar</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Temperature: <span className="text-cyan-400 font-bold">{temperature}°C</span>
              </label>
              <input
                type="range"
                min="-20"
                max="100"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>-20°C</span>
                <span>100°C</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Hydrogen Level: <span className="text-green-400 font-bold">{hydrogenLevel}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={hydrogenLevel}
                onChange={(e) => setHydrogenLevel(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>

            {(isPressureWarning || isTempWarning) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center space-x-2 p-4 rounded-lg bg-red-500/20 border border-red-500/50"
              >
                <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
                <div>
                  <p className="font-semibold text-red-300">Safety Warning!</p>
                  <p className="text-sm text-red-200">
                    {isPressureWarning && 'Pressure exceeds safe limit. '}
                    {isTempWarning && 'Temperature out of safe range.'}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Tank Visualization</h2>

            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-48 h-64 border-4 border-slate-600 rounded-3xl relative overflow-hidden bg-slate-900/50">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${levelPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-0 w-full bg-gradient-to-t from-purple-600 via-purple-500 to-pink-400"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white z-10 drop-shadow-lg">
                      {hydrogenLevel}%
                    </span>
                  </div>
                </div>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-slate-600 rounded-t-lg"></div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-600 rounded-b-lg"></div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Gauge className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300">Pressure</span>
                  </div>
                  <span className="text-2xl font-bold text-purple-400">{pressure} bar</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pressurePercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full rounded-full ${
                      isPressureWarning
                        ? 'bg-gradient-to-r from-red-500 to-red-600'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl p-4 border border-cyan-500/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-300">Temperature</span>
                  </div>
                  <span className="text-2xl font-bold text-cyan-400">{temperature}°C</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((temperature + 20) / 120) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full rounded-full ${
                      isTempWarning
                        ? 'bg-gradient-to-r from-red-500 to-red-600'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                    }`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/30">
            <h3 className="text-xl font-bold text-white mb-3">Storage Capacity</h3>
            <p className="text-4xl font-bold text-purple-400 mb-2">1000</p>
            <p className="text-gray-400">kg H₂</p>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
            <h3 className="text-xl font-bold text-white mb-3">Current Storage</h3>
            <p className="text-4xl font-bold text-green-400 mb-2">{(hydrogenLevel * 10).toFixed(0)}</p>
            <p className="text-gray-400">kg H₂</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
            <h3 className="text-xl font-bold text-white mb-3">Safety Status</h3>
            <p className={`text-4xl font-bold mb-2 ${isPressureWarning || isTempWarning ? 'text-red-400' : 'text-green-400'}`}>
              {isPressureWarning || isTempWarning ? 'Warning' : 'Normal'}
            </p>
            <p className="text-gray-400">System Status</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default H2Storage;

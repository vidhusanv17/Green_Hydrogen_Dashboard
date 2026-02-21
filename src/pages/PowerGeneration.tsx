import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Zap, Sun, Wind } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const PowerGeneration = () => {
  const { systemData, updatePowerGeneration } = useAppContext();
  const [inputPower, setInputPower] = useState(systemData.powerGeneration.inputPower);
  const [chartData, setChartData] = useState<Array<{ time: string; input: number; output: number }>>([]);

  useEffect(() => {
    updatePowerGeneration(inputPower);
  }, [inputPower]);

  useEffect(() => {
    const interval = setInterval(() => {
      const time = new Date().toLocaleTimeString();
      setChartData((prev) => {
        const newData = [
          ...prev,
          {
            time,
            input: systemData.powerGeneration.inputPower,
            output: systemData.powerGeneration.outputPower,
          },
        ];
        return newData.slice(-10);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [systemData.powerGeneration]);

  const outputPower = systemData.powerGeneration.outputPower;
  const efficiency = 85;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Zap className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Power Generation
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Renewable Energy Monitoring System</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Input Power Control</h2>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Renewable Power Input: <span className="text-yellow-400 font-bold">{inputPower} kW</span>
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                value={inputPower}
                onChange={(e) => setInputPower(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 kW</span>
                <span>1000 kW</span>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-8 mt-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Sun className="w-16 h-16 text-yellow-400" />
              </motion.div>
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Wind className="w-16 h-16 text-cyan-400" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Power Metrics</h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border border-yellow-500/30">
                <p className="text-gray-400 text-sm mb-2">Input Power</p>
                <p className="text-3xl font-bold text-yellow-400">{inputPower.toFixed(1)}</p>
                <p className="text-gray-500 text-sm">kW</p>
              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-500/30">
                <p className="text-gray-400 text-sm mb-2">Output Power</p>
                <p className="text-3xl font-bold text-green-400">{outputPower.toFixed(1)}</p>
                <p className="text-gray-500 text-sm">kW</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-300">Efficiency</span>
                <span className="text-2xl font-bold text-blue-400">{efficiency}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${efficiency}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-blue-400 to-green-400 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Real-Time Power Flow</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="input"
                  stroke="#fbbf24"
                  strokeWidth={3}
                  name="Input Power (kW)"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="output"
                  stroke="#34d399"
                  strokeWidth={3}
                  name="Output Power (kW)"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PowerGeneration;

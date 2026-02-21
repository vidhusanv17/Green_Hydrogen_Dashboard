import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Battery, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const PowerStorage = () => {
  const { systemData, updatePowerStorage } = useAppContext();
  const [inputPower, setInputPower] = useState(systemData.powerStorage.inputPower);
  const [outputPower, setOutputPower] = useState(systemData.powerStorage.outputPower);
  const [chartData, setChartData] = useState<Array<{ time: string; level: number }>>([]);

  useEffect(() => {
    updatePowerStorage(inputPower, outputPower);
  }, [inputPower, outputPower]);

  useEffect(() => {
    const interval = setInterval(() => {
      const time = new Date().toLocaleTimeString();
      setChartData((prev) => {
        const newData = [
          ...prev,
          {
            time,
            level: systemData.powerStorage.storageLevel,
          },
        ];
        return newData.slice(-15);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [systemData.powerStorage.storageLevel]);

  const { storageLevel, capacity } = systemData.powerStorage;
  const percentage = (storageLevel / capacity) * 100;
  const isWarningLow = percentage < 20;
  const isWarningHigh = percentage > 90;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Battery className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Power Storage
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Energy Storage Management System</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Power Flow Control</h2>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="text-gray-300 text-lg">Input Power</label>
                <span className="text-green-400 font-bold flex items-center">
                  <TrendingUp className="w-5 h-5 mr-1" />
                  {inputPower} kW
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                value={inputPower}
                onChange={(e) => setInputPower(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 kW</span>
                <span>500 kW</span>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="text-gray-300 text-lg">Output Power</label>
                <span className="text-red-400 font-bold flex items-center">
                  <TrendingDown className="w-5 h-5 mr-1" />
                  {outputPower} kW
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                value={outputPower}
                onChange={(e) => setOutputPower(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 kW</span>
                <span>500 kW</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-500/30">
              <p className="text-gray-400 text-sm mb-2">Net Power Flow</p>
              <p className="text-3xl font-bold text-white">{(inputPower - outputPower).toFixed(1)}</p>
              <p className="text-gray-500 text-sm">kW {inputPower > outputPower ? '(Charging)' : '(Discharging)'}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Battery Status</h2>

            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-56 border-4 border-slate-600 rounded-2xl relative overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${percentage}%` }}
                    transition={{ duration: 0.5 }}
                    className={`absolute bottom-0 w-full ${
                      isWarningLow
                        ? 'bg-gradient-to-t from-red-500 to-red-400'
                        : isWarningHigh
                        ? 'bg-gradient-to-t from-yellow-500 to-yellow-400'
                        : 'bg-gradient-to-t from-blue-500 to-cyan-400'
                    }`}
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-4 bg-slate-600 rounded"></div>
              </div>
            </div>

            <div className="text-center mb-6">
              <p className="text-5xl font-bold text-blue-400 mb-2">{percentage.toFixed(1)}%</p>
              <p className="text-gray-400">
                {storageLevel.toFixed(0)} / {capacity} kWh
              </p>
            </div>

            {(isWarningLow || isWarningHigh) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex items-center space-x-2 p-4 rounded-lg ${
                  isWarningLow ? 'bg-red-500/20 border border-red-500/50' : 'bg-yellow-500/20 border border-yellow-500/50'
                }`}
              >
                <AlertTriangle className={`w-6 h-6 ${isWarningLow ? 'text-red-400' : 'text-yellow-400'}`} />
                <span className={`font-semibold ${isWarningLow ? 'text-red-300' : 'text-yellow-300'}`}>
                  {isWarningLow ? 'Low Battery Warning!' : 'High Charge Warning!'}
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Storage Level History</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, capacity]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="level"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorLevel)"
                  name="Storage Level (kWh)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PowerStorage;

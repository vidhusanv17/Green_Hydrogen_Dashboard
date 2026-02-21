import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Droplets, Zap, FlaskConical } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Electrolysis = () => {
  const { systemData, updateElectrolysis } = useAppContext();
  const [powerConsumption, setPowerConsumption] = useState(systemData.electrolysis.powerConsumption);
  const [waterInput, setWaterInput] = useState(systemData.electrolysis.waterInput);

  useEffect(() => {
    updateElectrolysis(powerConsumption, waterInput);
  }, [powerConsumption, waterInput]);

  const hydrogenProduced = systemData.electrolysis.hydrogenProduced;
  const efficiency = ((hydrogenProduced / (powerConsumption * 0.025)) * 100).toFixed(1);

  const chartData = [
    {
      name: 'Current',
      power: powerConsumption,
      hydrogen: hydrogenProduced,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Droplets className="w-12 h-12 text-green-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Electrolysis
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Water to Hydrogen Conversion System</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Input Parameters</h2>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Power Consumption: <span className="text-yellow-400 font-bold">{powerConsumption} kW</span>
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                value={powerConsumption}
                onChange={(e) => setPowerConsumption(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 kW</span>
                <span>1000 kW</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-gray-300 mb-4 text-lg">
                Water Input: <span className="text-blue-400 font-bold">{waterInput} L</span>
              </label>
              <input
                type="range"
                min="0"
                max="500"
                value={waterInput}
                onChange={(e) => setWaterInput(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>0 L</span>
                <span>500 L</span>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-8 py-8">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Droplets className="w-20 h-20 text-blue-400" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <Zap className="w-16 h-16 text-yellow-400" />
              </motion.div>
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FlaskConical className="w-20 h-20 text-green-400" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Production Metrics</h2>

            <div className="grid grid-cols-1 gap-6">
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-500/30">
                <p className="text-gray-400 text-sm mb-2">Hydrogen Produced</p>
                <p className="text-5xl font-bold text-green-400 mb-2">{hydrogenProduced.toFixed(2)}</p>
                <p className="text-gray-500 text-sm">kg/hour</p>
              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-500/30">
                <p className="text-gray-400 text-sm mb-2">System Efficiency</p>
                <p className="text-5xl font-bold text-blue-400 mb-2">{efficiency}%</p>
                <p className="text-gray-500 text-sm">Conversion Rate</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-500/30">
                <p className="text-gray-400 text-sm mb-2">Energy per kg H₂</p>
                <p className="text-5xl font-bold text-purple-400 mb-2">
                  {hydrogenProduced > 0 ? (powerConsumption / hydrogenProduced).toFixed(1) : '0'}
                </p>
                <p className="text-gray-500 text-sm">kWh/kg</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl mb-6"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Power vs Hydrogen Production</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="power" fill="#fbbf24" name="Power Consumption (kW)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="hydrogen" fill="#34d399" name="Hydrogen Produced (kg)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-blue-500/10 to-green-500/10 rounded-2xl p-8 border border-blue-500/30 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Electrolysis Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-300">
            <div>
              <h4 className="font-semibold text-blue-400 mb-2">Step 1: Water Input</h4>
              <p className="text-sm">Pure water (H₂O) is fed into the electrolysis chamber.</p>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-400 mb-2">Step 2: Electrolysis</h4>
              <p className="text-sm">Electric current splits water molecules into hydrogen and oxygen.</p>
            </div>
            <div>
              <h4 className="font-semibold text-green-400 mb-2">Step 3: H₂ Collection</h4>
              <p className="text-sm">Hydrogen gas is collected and prepared for storage.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Electrolysis;

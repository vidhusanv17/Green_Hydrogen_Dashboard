import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { BarChart3, TrendingUp, Activity, Zap, Battery, Droplets, Database } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Analytics = () => {
  const { systemData } = useAppContext();
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalEnergyGenerated = systemData.powerGeneration.outputPower * (uptime / 3600);
  const totalHydrogenProduced = systemData.electrolysis.hydrogenProduced * (uptime / 3600);
  const storagePercentage = (systemData.powerStorage.storageLevel / systemData.powerStorage.capacity) * 100;

  const systemData2 = [
    { name: 'Power Gen', value: systemData.powerGeneration.outputPower, color: '#fbbf24' },
    { name: 'Storage', value: systemData.powerStorage.storageLevel / 10, color: '#3b82f6' },
    { name: 'Electrolysis', value: systemData.electrolysis.powerConsumption / 10, color: '#34d399' },
  ];

  const comparisonData = [
    {
      module: 'Power Gen',
      efficiency: 85,
      output: systemData.powerGeneration.outputPower,
    },
    {
      module: 'Storage',
      efficiency: 95,
      output: systemData.powerStorage.storageLevel / 50,
    },
    {
      module: 'Electrolysis',
      efficiency: 80,
      output: systemData.electrolysis.hydrogenProduced * 10,
    },
    {
      module: 'H2 Storage',
      efficiency: 98,
      output: systemData.h2Storage.hydrogenLevel * 5,
    },
  ];

  const kpiCards = [
    {
      title: 'Total Energy Generated',
      value: totalEnergyGenerated.toFixed(2),
      unit: 'kWh',
      icon: Zap,
      gradient: 'from-yellow-500 to-orange-500',
      change: '+12%',
    },
    {
      title: 'Power Storage Level',
      value: storagePercentage.toFixed(1),
      unit: '%',
      icon: Battery,
      gradient: 'from-blue-500 to-cyan-500',
      change: '+5%',
    },
    {
      title: 'Hydrogen Produced',
      value: totalHydrogenProduced.toFixed(2),
      unit: 'kg',
      icon: Droplets,
      gradient: 'from-green-500 to-emerald-500',
      change: '+18%',
    },
    {
      title: 'H2 Storage Level',
      value: systemData.h2Storage.hydrogenLevel.toFixed(0),
      unit: '%',
      icon: Database,
      gradient: 'from-purple-500 to-pink-500',
      change: '+8%',
    },
  ];

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <BarChart3 className="w-12 h-12 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              System Analytics
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Complete System Overview & Performance Metrics</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Activity className="w-8 h-8 text-green-400 animate-pulse" />
              <div>
                <p className="text-gray-400 text-sm">System Status</p>
                <p className="text-2xl font-bold text-green-400">Online</p>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Uptime</p>
              <p className="text-2xl font-bold text-blue-400 font-mono">{formatUptime(uptime)}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Overall Efficiency</p>
              <p className="text-2xl font-bold text-cyan-400">87%</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {kpiCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl hover:scale-105 transition-transform"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${card.gradient} mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-gray-400 text-sm mb-2">{card.title}</h3>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-white">{card.value}</p>
                    <p className="text-gray-500 text-sm">{card.unit}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-green-400 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{card.change}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">System Distribution</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={systemData2}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {systemData2.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Module Performance</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="module" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="efficiency" fill="#3b82f6" name="Efficiency (%)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="output" fill="#34d399" name="Output (Relative)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl p-6 border border-yellow-500/30">
            <div className="flex items-center justify-between mb-4">
              <Zap className="w-8 h-8 text-yellow-400" />
              <span className="text-sm text-gray-400">Power Gen</span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{systemData.powerGeneration.outputPower.toFixed(0)}</p>
            <p className="text-gray-400 text-sm">kW Output</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
            <div className="flex items-center justify-between mb-4">
              <Battery className="w-8 h-8 text-blue-400" />
              <span className="text-sm text-gray-400">Storage</span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{systemData.powerStorage.storageLevel.toFixed(0)}</p>
            <p className="text-gray-400 text-sm">kWh Stored</p>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
            <div className="flex items-center justify-between mb-4">
              <Droplets className="w-8 h-8 text-green-400" />
              <span className="text-sm text-gray-400">Electrolysis</span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{systemData.electrolysis.hydrogenProduced.toFixed(1)}</p>
            <p className="text-gray-400 text-sm">kg H₂/hr</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between mb-4">
              <Database className="w-8 h-8 text-purple-400" />
              <span className="text-sm text-gray-400">H2 Storage</span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{systemData.h2Storage.pressure}</p>
            <p className="text-gray-400 text-sm">bar Pressure</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;

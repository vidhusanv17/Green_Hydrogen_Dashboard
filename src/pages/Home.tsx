import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Battery, Droplets, Database, BarChart3 } from 'lucide-react';

const Home = () => {
  const cards = [
    {
      id: 1,
      title: 'Power Generation',
      icon: Zap,
      path: '/power-generation',
      gradient: 'from-yellow-500 to-orange-500',
      description: 'Monitor renewable energy input',
    },
    {
      id: 2,
      title: 'Power Storage',
      icon: Battery,
      path: '/power-storage',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Track energy storage levels',
    },
    {
      id: 3,
      title: 'Electrolysis',
      icon: Droplets,
      path: '/electrolysis',
      gradient: 'from-green-500 to-emerald-500',
      description: 'Water to hydrogen conversion',
    },
    {
      id: 4,
      title: 'H2 Storage',
      icon: Database,
      path: '/h2-storage',
      gradient: 'from-purple-500 to-pink-500',
      description: 'Hydrogen storage monitoring',
    },
    {
      id: 5,
      title: 'System Analytics',
      icon: BarChart3,
      path: '/analytics',
      gradient: 'from-cyan-500 to-blue-500',
      description: 'Complete system overview',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-green-400 to-cyan-400 bg-clip-text text-transparent">
              FLUID FUSION
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Green Hydrogen Intelligence Dashboard
          </p>
          <p className="text-lg text-gray-400">
            Renewable Energy to Hydrogen Ecosystem Monitoring System
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.id} variants={cardVariants}>
                <Link to={card.path} className="block group">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-green-500/0 group-hover:from-blue-500/10 group-hover:to-green-500/10 transition-all duration-300"></div>

                    <div className="relative z-10">
                      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${card.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {card.title}
                      </h3>

                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                        {card.description}
                      </p>
                    </div>

                    <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;

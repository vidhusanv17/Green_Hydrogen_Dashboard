import { Link, useLocation } from 'react-router-dom';
import { Home, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Navigation = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Zap className="w-8 h-8 text-blue-400 group-hover:text-green-400 transition-colors" />
              <div className="absolute inset-0 blur-xl bg-blue-400/50 group-hover:bg-green-400/50 transition-colors"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              FLUID FUSION
            </span>
          </Link>

          {!isHome && (
            <Link
              to="/"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 transition-all hover:scale-105"
            >
              <Home className="w-5 h-5 text-blue-400" />
              <span className="text-blue-400 font-medium">Home</span>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;

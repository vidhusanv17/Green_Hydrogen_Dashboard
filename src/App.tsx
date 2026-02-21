import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import PowerGeneration from './pages/PowerGeneration';
import PowerStorage from './pages/PowerStorage';
import Electrolysis from './pages/Electrolysis';
import H2Storage from './pages/H2Storage';
import Analytics from './pages/Analytics';

function App() {
  return (
    <AppProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/power-generation" element={<PowerGeneration />} />
          <Route path="/power-storage" element={<PowerStorage />} />
          <Route path="/electrolysis" element={<Electrolysis />} />
          <Route path="/h2-storage" element={<H2Storage />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;

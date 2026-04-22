import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MapExplorer from './pages/MapExplorer';
import SpeciesAnalytics from './pages/SpeciesAnalytics';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-forest-950 text-slate-200">
        <Navbar />
        <Sidebar />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'transparent',
              boxShadow: 'none',
              padding: 0,
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<MapExplorer />} />
          <Route path="/species" element={<SpeciesAnalytics />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

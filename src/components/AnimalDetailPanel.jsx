import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer,
} from 'recharts';
import {
  X, MapPin, Clock, Navigation, Activity,
  Gauge, Users, Mountain,
} from 'lucide-react';

const detailTabs = ['Overview', 'Movements', 'Behavior', 'Habitat', 'Threats'];

const elevationData = [
  { dist: 0, elev: 320 }, { dist: 10, elev: 290 }, { dist: 20, elev: 350 },
  { dist: 30, elev: 280 }, { dist: 40, elev: 310 }, { dist: 50, elev: 260 },
  { dist: 60, elev: 240 }, { dist: 70, elev: 300 }, { dist: 80, elev: 270 },
  { dist: 90, elev: 340 }, { dist: 100, elev: 290 }, { dist: 110, elev: 250 },
  { dist: 120, elev: 310 }, { dist: 130, elev: 280 }, { dist: 140, elev: 350 },
];

export default function AnimalDetailPanel({ animal, onClose }) {
  const [activeTab, setActiveTab] = useState('Overview');
  if (!animal) return null;

  const statusStyle = animal.status === 'Endangered'
    ? 'bg-danger-red/15 text-danger-red'
    : 'bg-amber-glow/15 text-amber-glow';

  const stats = [
    { label: 'Observed', value: animal.eventDate ? new Date(animal.eventDate).toLocaleDateString() : 'Unknown', icon: Clock },
    { label: 'Source', value: animal.source || 'Unknown', icon: Navigation },
    { label: 'Accuracy', value: animal.accuracy ? `${animal.accuracy}m` : 'N/A', icon: Gauge },
    { label: 'Dataset', value: animal.datasetName || 'Citizen Science', icon: Users },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-14 right-0 bottom-0 w-full sm:w-[420px] z-40 bg-[#0b1a0e] border-l border-forest-800/40 overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0b1a0e] border-b border-forest-800/40 px-5 py-4">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{animal.icon}</span>
              <div>
                <h3 className="text-base font-bold text-white">{animal.name || animal.species || 'Unknown Species'}</h3>
                <p className="text-[11px] text-forest-600 italic">{animal.scientific || animal.scientificName || 'Unknown'}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-forest-800/50 transition-colors"
            >
              <X className="w-4 h-4 text-forest-600" />
            </button>
          </div>
          <span className={`inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full mt-1 ${statusStyle}`}>
            {animal.status || 'Unknown'}
          </span>
        </div>

        {/* Info Row */}
        <div className="px-5 py-3 border-b border-forest-800/30 grid grid-cols-2 gap-y-2 text-xs">
          <div className="flex items-center gap-1.5 text-forest-500">
            <Users className="w-3 h-3" /> Count: <span className="text-forest-200 font-medium">18</span>
          </div>
          <div className="flex items-center gap-1.5 text-forest-500">
            <MapPin className="w-3 h-3" /> 
            {animal.decimalLatitude ? animal.decimalLatitude.toFixed(3) : animal.coordinates?.[0]?.toFixed(3) || 'N/A'}°S, 
            {animal.decimalLongitude ? animal.decimalLongitude.toFixed(3) : animal.coordinates?.[1]?.toFixed(3) || 'N/A'}°E
          </div>
          <div className="flex items-center gap-1.5 text-forest-500">
            <Clock className="w-3 h-3" /> Today, 10:34 AM
          </div>
          <div className="flex items-center gap-1.5 text-forest-500">
            <Activity className="w-3 h-3" /> Behavior: <span className="text-forest-200 font-medium">Moving</span>
          </div>
          <div className="col-span-2 flex items-center gap-1.5 text-forest-500">
            <Mountain className="w-3 h-3" /> Confidence: <span className="text-safe-green font-medium">92%</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 border-b border-forest-800/30">
          <div className="flex items-center gap-0.5 overflow-x-auto">
            {detailTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab
                    ? 'border-forest-400 text-white'
                    : 'border-transparent text-forest-600 hover:text-forest-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-5 py-4 space-y-4">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#0f2415] rounded-xl p-3 border border-forest-800/40">
                <p className="text-lg font-bold text-white">{s.value}</p>
                <p className="text-[10px] text-forest-600 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Elevation Profile */}
          <div className="bg-[#0f2415] rounded-xl p-4 border border-forest-800/40">
            <h4 className="text-xs font-semibold text-white mb-3">Elevation Profile</h4>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={elevationData}>
                <defs>
                  <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3dba56" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3dba56" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="dist" hide />
                <YAxis hide domain={['dataMin - 30', 'dataMax + 30']} />
                <Area type="monotone" dataKey="elev" stroke="#3dba56" fill="url(#elevGrad)" strokeWidth={1.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-1 text-[9px] text-forest-700">
              <span>0km</span><span>35km</span><span>70km</span><span>105km</span><span>140km</span>
            </div>
          </div>

          {/* Action Button */}
          <button className="w-full py-2.5 rounded-xl bg-forest-500 hover:bg-forest-400 text-white text-sm font-semibold transition-colors">
            View Details
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Filter, ChevronDown, Search, X, Flame, Route, Radio,
  PawPrint, MapPin, Clock, Shield, Eye,
} from 'lucide-react';
import WildlifeMap from '../components/WildlifeMap';
import AnimalDetailPanel from '../components/AnimalDetailPanel';
import { animalSpecies } from '../data/mockData';

export default function MapExplorer() {
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [filters, setFilters] = useState({ species: 'all', status: 'all', timeRange: 'last-30' });
  const [activeOverlay, setActiveOverlay] = useState('heatmap');

  const selectClass = "appearance-none bg-white/[0.04] border border-white/[0.06] rounded-xl px-3 py-2 pr-8 text-[12px] text-white/70 outline-none cursor-pointer focus:border-green-500/30 transition-colors";

  return (
    <div className="h-screen pt-16 relative flex flex-col bg-[#06140d]">
      {/* Filter Bar */}
      <div className="bg-[#06140d]/80 backdrop-blur-2xl border-b border-white/[0.04] px-5 lg:px-8 py-3 z-20">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Species Dropdown */}
          <div className="relative">
            <label className="text-[8px] text-white/15 uppercase tracking-[0.15em] font-semibold block mb-1">Species</label>
            <select
              value={filters.species}
              onChange={(e) => setFilters((f) => ({ ...f, species: e.target.value }))}
              className={selectClass}
            >
              <option value="all">All Species</option>
              {animalSpecies.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 bottom-2.5 w-3.5 h-3.5 text-white/20 pointer-events-none" />
          </div>

          {/* Time Range */}
          <div className="relative">
            <label className="text-[8px] text-white/15 uppercase tracking-[0.15em] font-semibold block mb-1">Time Range</label>
            <select
              value={filters.timeRange}
              onChange={(e) => setFilters((f) => ({ ...f, timeRange: e.target.value }))}
              className={selectClass}
            >
              <option value="last-24h">Last 24 Hours</option>
              <option value="last-7">Last 7 Days</option>
              <option value="last-30">Last 30 Days</option>
              <option value="last-90">Last 90 Days</option>
            </select>
            <ChevronDown className="absolute right-2.5 bottom-2.5 w-3.5 h-3.5 text-white/20 pointer-events-none" />
          </div>

          {/* Conservation Status */}
          <div className="relative">
            <label className="text-[8px] text-white/15 uppercase tracking-[0.15em] font-semibold block mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
              className={selectClass}
            >
              <option value="all">All Status</option>
              <option value="Endangered">Endangered</option>
              <option value="Vulnerable">Vulnerable</option>
            </select>
            <ChevronDown className="absolute right-2.5 bottom-2.5 w-3.5 h-3.5 text-white/20 pointer-events-none" />
          </div>

          <div className="ml-auto">
            <label className="text-[8px] text-transparent block mb-1">.</label>
            <button className="flex items-center gap-2 px-5 py-2 rounded-xl bg-green-500 hover:bg-green-400 text-white text-[12px] font-semibold transition-colors shadow-lg shadow-green-500/10">
              <Filter className="w-3.5 h-3.5" /> Apply
            </button>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        <WildlifeMap onSelectAnimal={setSelectedAnimal} filters={filters} />

        {/* Overlay Toggles - Top Left */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
          {[
            { id: 'heatmap', icon: Flame, label: 'Heatmap' },
            { id: 'trails', icon: Route, label: 'Trails' },
          ].map((o) => (
            <button
              key={o.id}
              onClick={() => setActiveOverlay(o.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[11px] font-medium transition-all backdrop-blur-xl ${
                activeOverlay === o.id
                  ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                  : 'bg-[#06140d]/80 text-white/30 border border-white/[0.06] hover:text-white/60'
              }`}
            >
              <o.icon className="w-3.5 h-3.5" />
              {o.label}
            </button>
          ))}

          {/* Live indicator */}
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/15 backdrop-blur-xl ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-[11px] text-red-400 font-medium">Live</span>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-center gap-4 bg-[#06140d]/80 backdrop-blur-2xl rounded-2xl px-6 py-4 border border-white/[0.04]">
            {[
              { icon: PawPrint, label: 'Total Detected', value: '24,751', color: '#22c55e' },
              { icon: MapPin, label: 'Active Locations', value: '64', color: '#3b82f6' },
              { icon: Shield, label: 'Endangered', value: '128', color: '#ef4444' },
              { icon: Eye, label: 'AI Accuracy', value: '92%', color: '#f59e0b' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${stat.color}15` }}>
                  <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white/90">{stat.value}</p>
                  <p className="text-[9px] text-white/25">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animal Detail Panel */}
      {selectedAnimal && (
        <AnimalDetailPanel animal={selectedAnimal} onClose={() => setSelectedAnimal(null)} />
      )}
    </div>
  );
}

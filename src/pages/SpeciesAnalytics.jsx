import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  PawPrint, ChevronDown, MapPin, Shield, TrendingUp,
  Activity, Crosshair, TreePine, AlertTriangle,
} from 'lucide-react';
import { animalSpecies, populationTrend } from '../data/mockData';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

const tabs = [
  { id: 'Overview', icon: Activity },
  { id: 'Population', icon: TrendingUp },
  { id: 'Movements', icon: Crosshair },
  { id: 'Habitat', icon: TreePine },
  { id: 'Threats', icon: AlertTriangle },
];

const topRegions = [
  { rank: 1, name: 'South Luangwa', count: '5,420', pct: 35 },
  { rank: 2, name: 'Kafue', count: '3,210', pct: 21 },
  { rank: 3, name: 'Lower Zambezi', count: '2,150', pct: 14 },
  { rank: 4, name: 'North Luangwa', count: '1,890', pct: 12 },
  { rank: 5, name: 'Liuwa Plain', count: '1,760', pct: 11 },
];

const ageDistribution = [
  { name: 'Calves', value: 15.3, color: '#22c55e' },
  { name: 'Juveniles', value: 24.6, color: '#f59e0b' },
  { name: 'Adults', value: 60.1, color: '#3b82f6' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0b1f16]/95 backdrop-blur-xl border border-white/[0.06] rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-white/50 mb-1.5 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          <span className="font-semibold">{p.name}:</span> {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

function StatCard({ value, label, icon: Icon, iconColor, delay = 0, suffix, badge }) {
  const animated = useAnimatedCounter(typeof value === 'number' ? value : 0, 1800);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-[#0b1f16]/80 backdrop-blur-xl rounded-2xl p-5 border border-white/[0.04] flex items-center gap-4"
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0`} style={{ backgroundColor: `${iconColor}15` }}>
        <Icon className="w-5 h-5" style={{ color: iconColor }} />
      </div>
      <div className="flex-1 min-w-0">
        {badge ? (
          <span className={`text-[12px] font-bold px-3 py-1 rounded-full inline-block ${badge.className}`}>
            {badge.text}
          </span>
        ) : (
          <div className="flex items-baseline gap-1.5">
            <p className="text-2xl font-bold text-white tracking-tight">
              {typeof value === 'number' ? animated.toLocaleString() : value}
            </p>
            {suffix && <span className="text-[11px] font-semibold text-green-400">{suffix}</span>}
          </div>
        )}
        <p className="text-[10px] text-white/25 mt-0.5">{label}</p>
      </div>
    </motion.div>
  );
}

export default function SpeciesAnalytics() {
  const [selectedSpecies, setSelectedSpecies] = useState(animalSpecies[0]);
  const [activeTab, setActiveTab] = useState('Overview');

  const pieData = ageDistribution.map((d) => ({ name: d.name, value: d.value }));

  return (
    <div className="min-h-screen bg-[#06140d] pt-16">
      <div className="px-6 md:px-16 lg:px-28 xl:px-40 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.15em] font-semibold mb-1">Analytics</p>
            <h1 className="text-2xl font-bold text-white tracking-tight">Species Insights</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={selectedSpecies.id}
                onChange={(e) => setSelectedSpecies(animalSpecies.find((s) => s.id === e.target.value) || animalSpecies[0])}
                className="appearance-none bg-white/[0.04] border border-white/[0.06] rounded-xl px-4 py-3 pr-10 text-[13px] text-white/80 font-medium outline-none cursor-pointer min-w-[180px] focus:border-green-500/30 transition-colors"
              >
                {animalSpecies.map((s) => (
                  <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.04] flex items-center justify-center text-2xl">
              {selectedSpecies.icon}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-8 bg-white/[0.03] rounded-2xl p-1.5 w-fit border border-white/[0.04]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-green-500/10 text-white border border-green-500/15'
                  : 'text-white/30 hover:text-white/60 border border-transparent'
              }`}
            >
              <tab.icon className={`w-3.5 h-3.5 ${activeTab === tab.id ? 'text-green-400' : ''}`} />
              {tab.id}
            </button>
          ))}
        </div>

        {/* Key Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard value={12540} label="Total Detected" icon={PawPrint} iconColor="#22c55e" delay={0} />
          <StatCard value={320} label="Currently Tracked" icon={Crosshair} iconColor="#3b82f6" delay={0.05} />
          <StatCard value={5} label="Active Regions" icon={MapPin} iconColor="#f59e0b" delay={0.1} />
          <StatCard
            value={0}
            label="IUCN Status"
            icon={Shield}
            iconColor={selectedSpecies.status === 'Endangered' ? '#ef4444' : '#f59e0b'}
            delay={0.15}
            badge={{
              text: selectedSpecies.status,
              className: selectedSpecies.status === 'Endangered'
                ? 'bg-red-500/10 text-red-400 border border-red-500/15'
                : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/15',
            }}
          />
          <StatCard value="" label="Growth Rate" icon={TrendingUp} iconColor="#22c55e" delay={0.2} suffix="+4.5%" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">

          {/* Population Trend */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-[#0b1f16]/80 backdrop-blur-xl rounded-3xl p-6 border border-white/[0.04] shadow-xl"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[14px] font-semibold text-white/90">Population Trend</h2>
              <span className="text-[10px] text-white/20 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.04] font-medium">Last 12 Months</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={populationTrend}>
                <defs>
                  <linearGradient id="speciesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="none" tick={{ fill: '#4ade80', fontSize: 10 }} tickLine={false} />
                <YAxis stroke="none" tick={{ fill: '#4ade80', fontSize: 10 }} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="elephants" name={selectedSpecies.name} stroke="#22c55e" fill="url(#speciesGrad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Right column */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">

            {/* Top Regions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-[#0b1f16]/80 backdrop-blur-xl rounded-3xl p-6 border border-white/[0.04] shadow-xl"
            >
              <h2 className="text-[14px] font-semibold text-white/90 mb-4">Top Regions</h2>
              <div className="space-y-3">
                {topRegions.map((r) => (
                  <div key={r.rank} className="group">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-md bg-white/[0.04] flex items-center justify-center text-[10px] text-white/25 font-bold">{r.rank}</span>
                        <span className="text-[12px] text-white/60">{r.name}</span>
                      </div>
                      <span className="text-[12px] text-white/80 font-semibold">{r.count}</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 transition-all" style={{ width: `${r.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Age Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0b1f16]/80 backdrop-blur-xl rounded-3xl p-6 border border-white/[0.04] shadow-xl"
            >
              <h2 className="text-[14px] font-semibold text-white/90 mb-4">Age Distribution</h2>
              <div className="flex items-center gap-6">
                <div className="w-28 h-28 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={30} outerRadius={48} dataKey="value" stroke="none" paddingAngle={3}>
                        {ageDistribution.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 flex-1">
                  {ageDistribution.map((d) => (
                    <div key={d.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                        <span className="text-[12px] text-white/50">{d.name}</span>
                      </div>
                      <span className="text-[13px] text-white/80 font-semibold">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

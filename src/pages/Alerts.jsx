import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  Bell, AlertTriangle, ShieldAlert, Info,
  Clock, Zap, X, MapPin,
} from 'lucide-react';
import { recentAlerts } from '../data/mockData';

const typeConfig = {
  danger: { icon: AlertTriangle, iconColor: '#ef4444', label: 'Critical', labelStyle: 'bg-red-500/10 text-red-400 border border-red-500/15' },
  warning: { icon: ShieldAlert, iconColor: '#f59e0b', label: 'Warning', labelStyle: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/15' },
  info: { icon: Info, iconColor: '#3b82f6', label: 'Info', labelStyle: 'bg-blue-500/10 text-blue-400 border border-blue-500/15' },
};

const filterPills = [
  { key: 'all', label: 'All Alerts', dotColor: null },
  { key: 'danger', label: 'Critical', dotColor: '#ef4444' },
  { key: 'warning', label: 'Warning', dotColor: '#f59e0b' },
  { key: 'info', label: 'Info', dotColor: '#3b82f6' },
];

export default function Alerts() {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const timeout = setTimeout(() => {
      toast.custom(
        (t) => (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="bg-[#0b1f16]/95 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl shadow-black/50 max-w-sm border border-white/[0.06]"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-white/90">Live Alert</p>
                <p className="text-[11px] text-white/30 mt-0.5">Unusual movement detected near protected corridor</p>
              </div>
              <button onClick={() => toast.dismiss(t.id)} className="text-white/20 hover:text-white/50 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ),
        { duration: 5000 }
      );
    }, 2500);
    return () => clearTimeout(timeout);
  }, []);

  const filteredAlerts = activeFilter === 'all'
    ? recentAlerts
    : recentAlerts.filter((a) => a.type === activeFilter);

  return (
    <div className="min-h-screen bg-[#06140d] pt-16">
      <Toaster position="top-right" />
      <div className="px-6 md:px-16 lg:px-28 xl:px-40 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.15em] font-semibold mb-1">Monitoring</p>
            <h1 className="text-2xl font-bold text-white tracking-tight">Alerts & Notifications</h1>
          </div>
          <button className="text-[12px] text-white/20 hover:text-white/50 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.04] transition-all hover:bg-white/[0.06]">
            Mark all as read
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 mb-6 bg-white/[0.03] rounded-2xl p-1.5 w-fit border border-white/[0.04]">
          {filterPills.map((pill) => (
            <button
              key={pill.key}
              onClick={() => setActiveFilter(pill.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-medium transition-all ${
                activeFilter === pill.key
                  ? 'bg-green-500/10 text-white border border-green-500/15'
                  : 'text-white/30 hover:text-white/60 border border-transparent'
              }`}
            >
              {pill.dotColor && (
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pill.dotColor }} />
              )}
              {pill.label}
            </button>
          ))}
        </div>

        {/* Alert List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredAlerts.map((alert, i) => {
              const config = typeConfig[alert.type];
              const IconComp = config.icon;
              return (
                <motion.div
                  key={alert.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-[#0b1f16]/80 backdrop-blur-xl rounded-2xl p-5 border border-white/[0.04] hover:border-white/[0.08] transition-all cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${config.iconColor}15` }}>
                      <IconComp className="w-5 h-5" style={{ color: config.iconColor }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <h3 className="text-[13px] font-semibold text-white/90">{alert.title}</h3>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${config.labelStyle}`}>
                          {config.label}
                        </span>
                      </div>
                      <p className="text-[12px] text-white/35 mb-2 leading-relaxed">{alert.description}</p>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5 text-[10px] text-white/20">
                          <MapPin className="w-3 h-3" /> {alert.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] text-white/20">
                          <Clock className="w-3 h-3" /> {alert.time}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] text-white/10 shrink-0 mt-1 font-medium">{alert.species}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

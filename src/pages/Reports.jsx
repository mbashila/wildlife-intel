import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, BarChart3, Globe, PawPrint, Shield, Eye } from 'lucide-react';

const reports = [
  { id: 1, title: 'Q4 2025 Conservation Summary', type: 'Quarterly', date: '2025-12-31', pages: 48, status: 'Published', icon: BarChart3, color: '#22c55e' },
  { id: 2, title: 'Elephant Migration Analysis', type: 'Species', date: '2025-12-15', pages: 32, status: 'Published', icon: PawPrint, color: '#8c6b4a' },
  { id: 3, title: 'Poaching Threat Assessment', type: 'Security', date: '2025-12-10', pages: 24, status: 'Published', icon: Shield, color: '#ef4444' },
  { id: 4, title: 'Zambia Habitat Health Index', type: 'Environmental', date: '2025-12-01', pages: 56, status: 'Published', icon: Globe, color: '#3b82f6' },
  { id: 5, title: 'Lion Population Recovery Report', type: 'Species', date: '2025-11-28', pages: 28, status: 'Published', icon: PawPrint, color: '#f59e0b' },
  { id: 6, title: 'Q1 2026 Projection Model', type: 'Quarterly', date: '2026-01-15', pages: 36, status: 'Draft', icon: BarChart3, color: '#14b8a6' },
  { id: 7, title: 'Kafue Monitoring System Review', type: 'Technical', date: '2025-11-20', pages: 20, status: 'Published', icon: Globe, color: '#94a3b8' },
  { id: 8, title: 'Rhino Tracking Update', type: 'Species', date: '2025-11-15', pages: 42, status: 'Published', icon: PawPrint, color: '#3b82f6' },
];

export default function Reports() {
  const [filterType, setFilterType] = useState('all');
  const types = ['all', ...new Set(reports.map(r => r.type))];
  const filtered = filterType === 'all' ? reports : reports.filter(r => r.type === filterType);

  return (
    <div className="min-h-screen bg-[#06140d] pt-16">
      <div className="px-6 md:px-16 lg:px-28 xl:px-40 py-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.15em] font-semibold mb-1">Documents</p>
          <h1 className="text-2xl font-bold text-white tracking-tight">Reports & Analysis</h1>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 mb-8 bg-white/[0.03] rounded-2xl p-1.5 w-fit border border-white/[0.04] flex-wrap">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2.5 rounded-xl text-[12px] font-medium transition-all ${
                filterType === type
                  ? 'bg-green-500/10 text-white border border-green-500/15'
                  : 'text-white/30 hover:text-white/60 border border-transparent'
              }`}
            >
              {type === 'all' ? 'All Reports' : type}
            </button>
          ))}
        </div>

        {/* Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-[#0b1f16]/80 backdrop-blur-xl rounded-2xl p-5 border border-white/[0.04] hover:border-white/[0.08] transition-all group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${report.color}15` }}>
                  <report.icon className="w-5 h-5" style={{ color: report.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[13px] font-semibold text-white/90 leading-snug">{report.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[9px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] text-white/30 border border-white/[0.04]">{report.type}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                      report.status === 'Published'
                        ? 'bg-green-500/10 text-green-400 border border-green-500/15'
                        : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/15'
                    }`}>{report.status}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-white/20 mb-5 px-1">
                <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {report.date}</span>
                <span className="flex items-center gap-1.5"><FileText className="w-3 h-3" /> {report.pages} pages</span>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-white text-[12px] font-semibold transition-colors shadow-lg shadow-green-500/10">
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.04] text-white/40 text-[12px] font-medium hover:text-white/70 hover:bg-white/[0.06] transition-all">
                  <Eye className="w-3.5 h-3.5" /> Preview
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

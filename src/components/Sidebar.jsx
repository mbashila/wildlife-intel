import { useState } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  PawPrint,
  Bell,
  FileText,
  Settings,
  HelpCircle,
  Leaf,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/map', icon: Map, label: 'Map Explorer' },
  { to: '/species', icon: PawPrint, label: 'Species Analytics' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
  { to: '/reports', icon: FileText, label: 'Reports' },
];

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help & Support' },
];

export default function Sidebar() {
  const [hovered, setHovered] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Invisible hover trigger zone along left edge */}
      <div
        className="fixed left-0 top-0 bottom-0 w-3 z-[60] hidden lg:block"
        onMouseEnter={() => setHovered(true)}
      />

      {/* Backdrop overlay */}
      {hovered && (
        <div
          className="fixed inset-0 z-[49] bg-black/20 backdrop-blur-[2px] hidden lg:block transition-opacity"
          onClick={() => setHovered(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`fixed left-0 top-0 bottom-0 w-[240px] z-50 bg-[#06140d]/95 backdrop-blur-2xl border-r border-white/[0.04] flex-col py-0 hidden lg:flex transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hovered ? 'translate-x-0 shadow-2xl shadow-black/40' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/20 shrink-0">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[14px] font-bold text-white tracking-tight leading-none">WildlifeWatch</p>
            <p className="text-[10px] text-white/25 leading-none mt-1">AI Conservation Platform</p>
          </div>
        </div>

        <div className="mx-5 h-px bg-white/[0.04]" />

        {/* Section Label */}
        <div className="px-6 pt-5 pb-2">
          <p className="text-[9px] font-semibold text-white/15 uppercase tracking-[0.15em]">Navigation</p>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 space-y-0.5">
          {navItems.map((item) => {
            const isActive = item.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-green-500/10 text-white border border-green-500/15'
                    : 'text-white/35 hover:text-white/70 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                  isActive
                    ? 'bg-green-500/20'
                    : 'bg-white/[0.03] group-hover:bg-white/[0.06]'
                }`}>
                  <item.icon className={`w-[16px] h-[16px] ${isActive ? 'text-green-400' : ''}`} />
                </div>
                <span className="flex-1">{item.label}</span>
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-sm shadow-green-400/50" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mx-5 h-px bg-white/[0.04]" />

        <div className="px-3 py-4 space-y-0.5">
          {bottomItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-[12px] font-medium text-white/20 hover:text-white/50 hover:bg-white/[0.04] transition-all duration-150 group"
            >
              <item.icon className="w-[16px] h-[16px] shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>

        {/* User Card */}
        <div className="mx-3 mb-4 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-md shadow-green-500/15 shrink-0">
              <span className="text-[9px] font-bold text-white">AZ</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-medium text-white/70 leading-none truncate">Dr. Amina Zulu</p>
              <p className="text-[9px] text-white/20 leading-none mt-1">Researcher</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

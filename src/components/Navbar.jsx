import { useState, useRef, useEffect } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  User,
  Settings,
  LogOut,
  Search,
  ChevronDown,
  Menu,
  X,
  Leaf,
  LayoutDashboard,
  Map,
  PawPrint,
  FileText,
  Command,
} from 'lucide-react';

const pageTitles = {
  '/': 'Dashboard',
  '/map': 'Map Explorer',
  '/species': 'Species Analytics',
  '/alerts': 'Alerts',
  '/reports': 'Reports',
};

const pageSubtitles = {
  '/': 'Wildlife monitoring overview',
  '/map': 'Real-time tracking',
  '/species': 'Population insights',
  '/alerts': 'Notifications',
  '/reports': 'Analysis & reports',
};

const mobileNavItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/map', icon: Map, label: 'Map Explorer' },
  { to: '/species', icon: PawPrint, label: 'Species Analytics' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
  { to: '/reports', icon: FileText, label: 'Reports' },
];

export default function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const location = useLocation();
  const pageTitle = pageTitles[location.pathname] || 'Dashboard';
  const pageSubtitle = pageSubtitles[location.pathname] || '';
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#06140d]/80 backdrop-blur-2xl border-b border-white/[0.04]">
      <div className="h-full px-5 lg:px-8 flex items-center">

        {/* Left: Logo + Page Title */}
        <div className="flex items-center gap-4 shrink-0">
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/20">
              <Leaf className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[13px] font-bold text-white tracking-tight leading-none">WildlifeWatch</p>
              <p className="text-[9px] text-white/30 leading-none mt-0.5">AI Conservation</p>
            </div>
          </NavLink>

          <div className="hidden lg:block w-px h-7 bg-white/[0.06] mx-1" />

          <div className="hidden lg:block">
            <h1 className="text-[15px] font-semibold text-white/90 leading-none">{pageTitle}</h1>
            <p className="text-[10px] text-white/25 leading-none mt-1">{pageSubtitle}</p>
          </div>
        </div>

        <div className="flex-1" />

        {/* Center: Search */}
        <div className={`hidden md:flex items-center gap-2.5 rounded-xl px-4 py-2.5 transition-all duration-200 max-w-md w-full mx-6 ${
          searchFocused
            ? 'bg-white/[0.08] border border-green-500/30 shadow-lg shadow-green-500/5'
            : 'bg-white/[0.04] border border-white/[0.06]'
        }`}>
          <Search className={`w-4 h-4 shrink-0 transition-colors ${searchFocused ? 'text-green-400' : 'text-white/20'}`} />
          <input
            type="text"
            placeholder="Search species, locations, alerts..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent text-[13px] text-white/80 placeholder-white/20 outline-none w-full font-light"
          />
          <kbd className="hidden lg:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] text-[9px] text-white/20 font-medium shrink-0">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </div>

        <div className="flex-1" />

        {/* Right: Actions */}
        <div className="flex items-center gap-1">

          {/* Mobile search */}
          <button className="md:hidden p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors">
            <Search className="w-[18px] h-[18px] text-white/30" />
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl hover:bg-white/[0.06] transition-all group">
            <Bell className="w-[18px] h-[18px] text-white/30 group-hover:text-white/60 transition-colors" />
            <span className="absolute top-1.5 right-1.5 w-[18px] h-[18px] flex items-center justify-center rounded-full bg-green-500 text-[8px] font-bold text-white shadow-lg shadow-green-500/30 ring-2 ring-[#06140d]">
              3
            </span>
          </button>

          <div className="w-px h-7 bg-white/[0.06] mx-2 hidden md:block" />

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className={`flex items-center gap-2.5 py-1.5 px-2 rounded-xl transition-all ${
                profileOpen ? 'bg-white/[0.08]' : 'hover:bg-white/[0.06]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-md shadow-green-500/15 ring-2 ring-green-500/20">
                <span className="text-[10px] font-bold text-white">AZ</span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-[12px] font-medium text-white/80 leading-none">Dr. Amina Zulu</p>
                <p className="text-[10px] text-white/25 leading-none mt-1">Researcher</p>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-white/20 transition-transform duration-200 hidden md:block ${profileOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute right-0 top-14 w-56 bg-[#0b1f16]/95 backdrop-blur-2xl border border-white/[0.06] rounded-2xl shadow-2xl shadow-black/60 overflow-hidden"
                >
                  <div className="p-4 border-b border-white/[0.04]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-md">
                        <span className="text-xs font-bold text-white">AZ</span>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-white/90">Dr. Amina Zulu</p>
                        <p className="text-[11px] text-white/30">Research Director</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[12px] text-white/50 hover:text-white/80 hover:bg-white/[0.06] transition-all">
                      <User className="w-4 h-4" /> Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[12px] text-white/50 hover:text-white/80 hover:bg-white/[0.06] transition-all">
                      <Settings className="w-4 h-4" /> Settings
                    </button>
                  </div>
                  <div className="p-1.5 border-t border-white/[0.04]">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[12px] text-red-400/70 hover:text-red-400 hover:bg-red-500/[0.06] transition-all">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors ml-1"
          >
            {mobileOpen ? <X className="w-5 h-5 text-white/50" /> : <Menu className="w-5 h-5 text-white/50" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-[#06140d]/95 backdrop-blur-2xl border-t border-white/[0.04]"
          >
            <div className="p-3 space-y-0.5">
              {mobileNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-medium transition-all ${
                      isActive
                        ? 'text-white bg-green-500/15 border border-green-500/20'
                        : 'text-white/40 hover:text-white/70 hover:bg-white/[0.04]'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

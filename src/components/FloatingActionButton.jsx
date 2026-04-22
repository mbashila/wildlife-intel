import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ScanSearch, Download, Layers, Radio } from 'lucide-react';

const actions = [
  { icon: ScanSearch, label: 'Analyze Area', color: '#3dba56' },
  { icon: Download, label: 'Export Data', color: '#3b82f6' },
  { icon: Layers, label: 'Toggle Layers', color: '#f59e0b' },
  { icon: Radio, label: 'Live Feed', color: '#ef4444' },
];

export default function FloatingActionButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col-reverse items-center gap-3">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 shadow-xl shadow-forest-400/20 flex items-center justify-center hover:shadow-forest-400/40 transition-shadow"
      >
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus className="w-6 h-6 text-white" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open &&
          actions.map((action, i) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ delay: i * 0.05, duration: 0.2 }}
              className="group relative w-12 h-12 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
              onClick={() => setOpen(false)}
            >
              <action.icon className="w-5 h-5" style={{ color: action.color }} />
              <span className="absolute right-full mr-3 px-2.5 py-1 rounded-lg glass text-xs text-forest-200 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {action.label}
              </span>
            </motion.button>
          ))}
      </AnimatePresence>
    </div>
  );
}

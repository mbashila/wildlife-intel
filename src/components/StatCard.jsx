import { motion } from 'framer-motion';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

export default function StatCard({ title, value, unit, icon: Icon, color, change, delay = 0, decimals = 0 }) {
  const animatedValue = useAnimatedCounter(value, 2000, decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-5 hover:shadow-lg hover:shadow-forest-400/5 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {change !== undefined && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              change >= 0
                ? 'bg-safe-green/15 text-safe-green'
                : 'bg-danger-red/15 text-danger-red'
            }`}
          >
            {change >= 0 ? '+' : ''}{change}{typeof change === 'number' && change % 1 !== 0 ? '' : ''}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white tracking-tight">
        {animatedValue.toLocaleString()}
        {unit && <span className="text-sm font-normal text-forest-500 ml-1">{unit}</span>}
      </p>
      <p className="text-xs text-forest-500 mt-1 font-medium">{title}</p>
    </motion.div>
  );
}

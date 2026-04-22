import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', delay = 0, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`glass rounded-2xl ${hover ? 'hover:shadow-lg hover:shadow-forest-400/5 transition-shadow duration-300' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}

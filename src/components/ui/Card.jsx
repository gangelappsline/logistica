import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export function Card({ className, children, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn('rounded-2xl bg-ink-800/80 border border-white/10 shadow-card', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function GlassCard({ className, children, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn('glass-card rounded-2xl p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 px-6 pt-5 pb-4">
      <div>
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-steel-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

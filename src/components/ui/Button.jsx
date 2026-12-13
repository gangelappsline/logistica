import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-crimson-600 text-white hover:bg-crimson-500 shadow-glow',
  secondary: 'bg-white text-ink-900 hover:bg-steel-100',
  outline: 'border border-white/30 text-white hover:border-crimson-500 hover:text-crimson-400 bg-transparent',
  glass: 'glass text-white hover:bg-white/15',
  ghost: 'text-steel-200 hover:text-white hover:bg-white/10',
  dark: 'bg-ink-900 text-white hover:bg-ink-700',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500/60 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

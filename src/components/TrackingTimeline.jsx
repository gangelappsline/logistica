import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PackageCheck, Landmark, Truck, Home, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '../utils/cn';

const ICONS = {
  received: PackageCheck,
  customs: Landmark,
  transit: Truck,
  outForDelivery: Home,
  delivered: CheckCircle2,
};

/**
 * Reusable shipment timeline.
 * Props: shipment (from mockData), compact (bool)
 */
export default function TrackingTimeline({ shipment, compact = false }) {
  const { t } = useTranslation();
  if (!shipment) return null;

  const steps = shipment.timeline;
  const current = shipment.currentStep;

  return (
    <ol className={cn('relative', compact ? 'space-y-5' : 'space-y-7')}>
      {/* progress rail */}
      <span className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10" aria-hidden />
      <motion.span
        initial={{ height: 0 }}
        animate={{ height: `${(current / (steps.length - 1)) * 100}%` }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute left-[19px] top-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-crimson-500 to-crimson-600"
        aria-hidden
      />

      {steps.map((step, i) => {
        const Icon = ICONS[step.status] || Circle;
        const done = i < current;
        const isCurrent = i === current;
        const upcoming = i > current;

        return (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * i, duration: 0.4 }}
            className="relative flex gap-4"
          >
            <span
              className={cn(
                'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                done && 'border-crimson-600 bg-crimson-600 text-white',
                isCurrent && 'border-crimson-500 bg-ink-900 text-crimson-400 shadow-glow animate-pulse-slow',
                upcoming && 'border-white/15 bg-ink-800 text-steel-500'
              )}
            >
              <Icon className="h-5 w-5" />
              {isCurrent && (
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-crimson-600/30" />
              )}
            </span>

            <div className={cn('min-w-0 flex-1', upcoming && 'opacity-50')}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className={cn('font-semibold', isCurrent ? 'text-white' : 'text-steel-100')}>
                  {t(`status.${step.status}`)}
                </p>
                {isCurrent && (
                  <span className="rounded-full bg-crimson-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {t('tracking.currentStatus')}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-steel-400">{step.location}</p>
              <p className="text-xs text-steel-500">
                {step.date} · {step.note}
              </p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

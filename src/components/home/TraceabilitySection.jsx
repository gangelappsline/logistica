import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Gauge, Lock, MapPin, Navigation, Radar, Route, Truck, Weight } from 'lucide-react';
import { shipments } from '../../data/mockData';
import TrackingTimeline from '../TrackingTimeline';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';
import OSMMap from './OSMMap';

const LIVE_STATS = {
  'LR-2026-8841': { speed: '62 km/h', unit: 'U-042', distanceKm: 780, updated: 'hace 4 min' },
  'LR-2026-7730': { speed: '—', unit: 'U-017', distanceKm: 290, updated: 'Entregado' },
  'LR-2026-5521': { speed: '58 km/h', unit: 'U-063', distanceKm: 1150, updated: 'hace 12 min' },
  'LR-2026-4410': { speed: '64 km/h', unit: 'U-105', distanceKm: 880, updated: 'hace 7 min' },
};

export default function TraceabilitySection() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(shipments[0].id);
  const shipment = useMemo(() => shipments.find((s) => s.id === activeId) || shipments[0], [activeId]);
  const current = shipment.timeline[shipment.currentStep];
  const progress = shipment.currentStep / (shipment.timeline.length - 1);
  const progressPct = Math.round(progress * 100);
  const live = LIVE_STATS[shipment.id] || LIVE_STATS['LR-2026-8841'];
  const remainingKm = Math.round(live.distanceKm * (1 - progressPct / 100));

  return (
    <section id="rastreabilidad" className="relative scroll-mt-24 border-y border-white/10 bg-ink-950/60 py-20">
      <div className="absolute inset-0 bg-dots opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-steel-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {t('traceability.badge')}
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('traceability.title')}</h2>
          <p className="mt-3 text-steel-400">{t('traceability.subtitle')}</p>
          <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-xs leading-relaxed text-steel-500">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson-400" />
            <span>{t('traceability.privateNote')}</span>
          </p>
        </div>

        {/* Feature chips */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-3">
          {t('traceability.features', { returnObjects: true }).map((f, i) => (
            <div key={i} className="glass rounded-xl px-4 py-3 text-center">
              <p className="text-sm font-bold text-white">{f.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-steel-400">{f.text}</p>
            </div>
          ))}
        </div>

        {/* Shipment selector */}
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Embarques">
          {shipments.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === activeId}
              onClick={() => setActiveId(s.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-semibold transition',
                s.id === activeId
                  ? 'border-crimson-500 bg-crimson-600 text-white shadow-glow'
                  : 'border-white/15 bg-white/5 text-steel-300 hover:border-white/30 hover:text-white'
              )}
            >
              {s.id}
            </button>
          ))}
        </div>

        {/* Map + nodes */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* LEFT: OpenStreetMap with trip info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-card lg:col-span-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-400">
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-white">{shipment.id}</p>
                  <p className="text-xs text-steel-400">{shipment.origin} → {shipment.destination}</p>
                </div>
              </div>
              <Badge tone={current.status === 'delivered' ? 'green' : 'amber'}>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                {t('traceability.live')} · {t(`status.${current.status}`)}
              </Badge>
            </div>

            <div className="relative h-[420px] w-full sm:h-[480px]">
              <OSMMap shipmentId={shipment.id} progress={progress} />
              <div className="pointer-events-none absolute left-4 top-4 z-[500] flex items-center gap-2 rounded-full bg-ink-950/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Radar className="h-3.5 w-3.5 text-emerald-400" />
                {t('traceability.mapTitle')}
              </div>
              <div className="pointer-events-none absolute bottom-4 right-4 z-[500] rounded-full bg-ink-950/85 px-3 py-1.5 text-[11px] font-semibold text-steel-300 backdrop-blur">
                © OpenStreetMap
              </div>
            </div>

            {/* Trip meta */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 px-5 py-4 sm:grid-cols-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs text-steel-400"><Gauge className="h-3.5 w-3.5" /> {t('traceability.speed')}</p>
                <p className="mt-1 text-sm font-bold text-white">{live.speed}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-steel-400"><Truck className="h-3.5 w-3.5" /> {t('traceability.unit')}</p>
                <p className="mt-1 text-sm font-bold text-white">{live.unit}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-steel-400"><Route className="h-3.5 w-3.5" /> {t('traceability.distance')}</p>
                <p className="mt-1 text-sm font-bold text-white">{live.distanceKm.toLocaleString('es-MX')} km</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-steel-400"><Navigation className="h-3.5 w-3.5" /> {t('traceability.remaining')}</p>
                <p className="mt-1 text-sm font-bold text-white">{remainingKm.toLocaleString('es-MX')} km</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="border-t border-white/10 px-5 py-4">
              <div className="flex items-center justify-between text-xs text-steel-400">
                <span>{t('traceability.progress')}</span>
                <span className="font-bold text-white">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-crimson-600 to-crimson-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-steel-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-crimson-400" />
                  {t('traceability.lastUpdate')}: {live.updated} · {current.location}
                </span>
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> ETA {shipment.eta}</span>
                  <span className="flex items-center gap-1"><Weight className="h-3.5 w-3.5" /> {shipment.weight}</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: tracking nodes */}
          <div className="rounded-2xl border border-white/10 bg-ink-800/80 p-6 shadow-card lg:col-span-2">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white">{t('traceability.nodesTitle')}</h3>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> {t('traceability.live')}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={shipment.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3 }}
              >
                <TrackingTimeline shipment={shipment} compact />
              </motion.div>
            </AnimatePresence>
            <Link
              to="/login"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-crimson-500"
            >
              <Lock className="h-4 w-4" /> {t('traceability.viewPanel')} <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-center text-xs text-steel-500">{t('traceability.demoNote')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Gauge, MapPin, Navigation, Radar, Route, Truck, Weight } from 'lucide-react';
import { shipments } from '../../data/mockData';
import { MAP_ROUTES, pathFromPoints, pointAlongRoute } from '../../data/logistics';
import TrackingTimeline from '../TrackingTimeline';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';

// Simplified Mexico silhouette (stylized, not to scale) for the demo map.
const MEXICO_PATH =
  'M120,90 L300,55 L470,70 L640,95 L720,150 L700,230 L640,300 L600,380 L520,430 L430,445 L330,430 L240,400 L160,360 L110,300 L95,220 L105,140 Z';

const LIVE_STATS = {
  'LR-2026-8841': { speed: '62 km/h', unit: 'U-042', distanceKm: 780, updated: 'hace 4 min' },
  'LR-2026-7730': { speed: '—', unit: 'U-017', distanceKm: 290, updated: 'Entregado' },
  'LR-2026-5521': { speed: '58 km/h', unit: 'U-063', distanceKm: 1150, updated: 'hace 12 min' },
  'LR-2026-4410': { speed: '64 km/h', unit: 'U-105', distanceKm: 880, updated: 'hace 7 min' },
};

function RouteMap({ shipment }) {
  const route = MAP_ROUTES[shipment.id] || MAP_ROUTES['LR-2026-8841'];
  const points = route.points;
  const progress = shipment.currentStep / (shipment.timeline.length - 1);
  const truck = pointAlongRoute(points, progress);
  const origin = points[0];
  const destination = points[points.length - 1];
  const path = pathFromPoints(points);

  return (
    <svg viewBox="0 0 800 520" className="h-full w-full" role="img" aria-label={`Ruta ${shipment.origin} a ${shipment.destination}`}>
      <defs>
        <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e5383b" />
          <stop offset="100%" stopColor="#f36d6d" />
        </linearGradient>
        <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="800" height="520" fill="#0a0a0a" />
      <rect width="800" height="520" fill="url(#mapGrid)" />

      {/* Ocean */}
      <text x="70" y="470" fill="rgba(163,163,174,0.55)" fontSize="13" letterSpacing="3" fontStyle="italic">OCÉANO PACÍFICO</text>
      <text x="640" y="470" fill="rgba(163,163,174,0.4)" fontSize="11" letterSpacing="2" fontStyle="italic">GOLFO DE MÉXICO</text>

      {/* Landmass */}
      <path d={MEXICO_PATH} fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

      {/* Full route (dim) */}
      <path d={path} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" />

      {/* Completed portion */}
      <motion.path
        key={shipment.id}
        d={path}
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={progress}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: progress }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Intermediate nodes */}
      {points.slice(1, -1).map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="7" fill="#141414" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          <text x={p.x + 12} y={p.y + 4} fill="rgba(201,201,209,0.85)" fontSize="11">{p.label}</text>
        </g>
      ))}

      {/* Origin */}
      <g>
        <circle cx={origin.x} cy={origin.y} r="14" fill="rgba(193,18,31,0.25)" />
        <circle cx={origin.x} cy={origin.y} r="7" fill="#c1121f" stroke="#fff" strokeWidth="2" />
        <text x={origin.x} y={origin.y + 32} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{origin.label}</text>
      </g>

      {/* Destination */}
      <g>
        <circle cx={destination.x} cy={destination.y} r="14" fill="rgba(255,255,255,0.12)" />
        <circle cx={destination.x} cy={destination.y} r="7" fill="#fff" stroke="#c1121f" strokeWidth="2" />
        <text x={destination.x} y={destination.y + 32} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{destination.label}</text>
      </g>

      {/* Truck marker */}
      <motion.g
        key={`truck-${shipment.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, x: truck.x, y: truck.y }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle r="18" fill="rgba(229,56,59,0.25)">
          <animate attributeName="r" values="14;22;14" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle r="11" fill="#c1121f" stroke="#fff" strokeWidth="2" />
        <text y="4" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">LR</text>
      </motion.g>

      {/* Compass */}
      <g transform="translate(745,60)">
        <circle r="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
        <path d="M0,-14 L5,4 L0,0 L-5,4 Z" fill="#e5383b" />
        <text y="18" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontWeight="700">N</text>
      </g>
    </svg>
  );
}

export default function TraceabilitySection() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(shipments[0].id);
  const shipment = useMemo(() => shipments.find((s) => s.id === activeId) || shipments[0], [activeId]);
  const current = shipment.timeline[shipment.currentStep];
  const progressPct = Math.round((shipment.currentStep / (shipment.timeline.length - 1)) * 100);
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
          {/* LEFT: map with trip info */}
          <motion.div
            key={shipment.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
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

            <div className="relative aspect-[800/520] w-full">
              <RouteMap shipment={shipment} />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Radar className="h-3.5 w-3.5 text-emerald-400" />
                {t('traceability.mapTitle')}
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
              to={`/track/${shipment.id}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-crimson-500"
            >
              {t('traceability.viewFull')} <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-center text-xs text-steel-500">{t('traceability.demoNote')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

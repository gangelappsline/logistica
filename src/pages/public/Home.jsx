import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Anchor, Radar, Truck, Landmark, ArrowRight, ShieldCheck, Award, BadgeCheck, Star } from 'lucide-react';
import TrackingSearch from '../../components/TrackingSearch';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';

const WHY_ICONS = [Anchor, Radar, Truck, Landmark];
const CERTS = ['ISO 9001:2015', 'C-TPAT', 'OEA · Aduana MX', 'NOM-012-SCT', 'BASC', 'Sello de Calidad'];

export default function Home() {
  const { t } = useTranslation();
  const why = t('why.items', { returnObjects: true });
  const stats = [
    { value: '48,500+', label: t('hero.stats.shipments') },
    { value: '32', label: t('hero.stats.cities') },
    { value: '98.6%', label: t('hero.stats.onTime') },
    { value: '30+', label: t('hero.stats.years') },
  ];

  return (
    <PageTransition>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-port.jpg" alt="Puerto de Manzanillo" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/60 to-ink-900" />
          <div className="absolute inset-0 bg-grid opacity-60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 lg:px-8 lg:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-steel-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-crimson-500" />
              {t('hero.badge')}
            </span>

            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {t('hero.titleA')}{' '}
              <span className="text-gradient">{t('hero.titleB')}</span>
              <br />
              {t('hero.titleC')}
            </h1>

            <p className="mt-6 max-w-xl text-lg text-steel-300">{t('hero.subtitle')}</p>

            {/* Tracking — prominent element */}
            <div className="mt-10 max-w-xl">
              <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
                <Radar className="h-5 w-5 text-crimson-400" /> {t('tracking.title')}
              </h2>
              <TrackingSearch large />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 font-semibold text-white shadow-glow transition hover:bg-crimson-500"
              >
                {t('hero.ctaPrimary')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/servicios"
                className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white transition hover:bg-white/15"
              >
                {t('hero.ctaSecondary')}
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5">
                <dt className="order-2 mt-1 block text-sm text-steel-400">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-white">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────────────────── */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('why.title')}</h2>
          <p className="mt-3 text-steel-400">{t('why.subtitle')}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <GlassCard key={i}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-400">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">{item.text}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ── CERTIFICATIONS MARQUEE ───────────────────────────────────────── */}
      <section className="border-y border-white/10 bg-ink-950/60 py-8">
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10">
            {[...CERTS, ...CERTS].map((c, i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-steel-400">
                {i % 3 === 0 ? <ShieldCheck className="h-4 w-4 text-crimson-500" /> : i % 3 === 1 ? <Award className="h-4 w-4 text-crimson-500" /> : <BadgeCheck className="h-4 w-4 text-crimson-500" />}
                {c}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-steel-500">
          <Star className="h-4 w-4 fill-crimson-500 text-crimson-500" />
          4.9/5 · +300 clientes activos en todo México
        </p>
      </section>
    </PageTransition>
  );
}

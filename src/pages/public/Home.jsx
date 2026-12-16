import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Anchor, Radar, Truck, Landmark, ArrowRight, ShieldCheck, Award, BadgeCheck, Quote, Calculator, PhoneCall, Clock3 } from 'lucide-react';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';
import TraceabilitySection from '../../components/home/TraceabilitySection';
import QuoteSection from '../../components/home/QuoteSection';
import FaqSection from '../../components/home/FaqSection';
import { marketingCopy } from '../../data/marketingCopy';

const WHY_ICONS = [Anchor, Radar, Truck, Landmark];
const SERVICE_TAGS = ['FTL · LTL', 'Coordinación portuaria', 'Rutas nacionales', 'Seguimiento por hitos', 'Carga especializada', 'Entrega B2B'];

export default function Home() {
  const { t, i18n } = useTranslation();
  const copy = marketingCopy[i18n.language?.startsWith('en') ? 'en' : 'es'];
  const why = copy.why.items;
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

            {/* CTAs — cotización (el rastreo es privado, en el panel del cliente) */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#cotizador"
                className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-7 py-4 text-base font-semibold text-white shadow-glow transition hover:bg-crimson-500"
              >
                <Calculator className="h-5 w-5" /> {t('hero.ctaPrimary')} <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contacto"
                className="glass inline-flex items-center gap-2 rounded-xl px-7 py-4 text-base font-semibold text-white transition hover:bg-white/15"
              >
                <PhoneCall className="h-5 w-5 text-crimson-400" /> {t('hero.ctaTertiary')}
              </Link>
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold text-steel-300 transition hover:text-white"
              >
                {t('hero.ctaSecondary')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-steel-300">
              <li className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-crimson-400" /> {t('hero.trustTime')}</li>
              <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-crimson-400" /> {t('hero.trustNoSignup')}</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-crimson-400" /> {t('hero.trustSecure')}</li>
            </ul>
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
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.why.title}</h2>
          <p className="mt-3 text-steel-400">{copy.why.subtitle}</p>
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

      {/* ── TRACEABILITY (live map + tracking nodes) ───────────────────── */}
      <TraceabilitySection />

      {/* ── QUOTE TOOL (origin/destination + cargo) ────────────────────── */}
      <QuoteSection />

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── ILLUSTRATIVE CUSTOMER STORIES ─────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson-400">{i18n.language.startsWith('en') ? 'Industry perspectives' : 'Perspectivas por industria'}</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.cases.title}</h2>
          <p className="mt-3 text-sm text-steel-500">{copy.cases.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {copy.cases.items.map((story) => (
            <GlassCard key={story.title} className="p-6 sm:p-7">
              <span className="inline-flex rounded-full border border-crimson-500/20 bg-crimson-600/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-crimson-300">{story.industry}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{story.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-300"><span className="font-semibold text-white">{i18n.language.startsWith('en') ? 'Challenge' : 'Reto'}: </span>{story.challenge}</p>
              <p className="mt-2 text-sm leading-relaxed text-steel-400"><span className="font-semibold text-steel-200">{i18n.language.startsWith('en') ? 'Approach' : 'Enfoque'}: </span>{story.approach}</p>
              <div className="mt-5 border-t border-white/10 pt-5">
                <Quote className="h-5 w-5 text-crimson-400" />
                <blockquote className="mt-2 text-sm italic leading-relaxed text-steel-200">{story.quote}</blockquote>
                <p className="mt-3 text-xs font-semibold text-steel-500">{story.attribution}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── SERVICE CAPABILITIES ─────────────────────────────────────────── */}
      <section className="border-y border-white/10 bg-ink-950/60 py-8">
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10">
            {[...SERVICE_TAGS, ...SERVICE_TAGS].map((label, i) => (
              <span key={`${label}-${i}`} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-steel-400">
                {i % 3 === 0 ? <ShieldCheck className="h-4 w-4 text-crimson-500" /> : i % 3 === 1 ? <Award className="h-4 w-4 text-crimson-500" /> : <BadgeCheck className="h-4 w-4 text-crimson-500" />}
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

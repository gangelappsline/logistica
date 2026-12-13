import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Target, Eye, HeartHandshake } from 'lucide-react';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';

const MILESTONES = [
  { year: '1992', text: 'Nace Logística Rodríguez con 3 unidades en Manzanillo.' },
  { year: '2001', text: 'Primer CEDI propio dentro del recinto portuario.' },
  { year: '2010', text: 'División de aduana integrada con agentes propios.' },
  { year: '2018', text: 'Plataforma de trazabilidad GPS en tiempo real.' },
  { year: '2024', text: 'Flotilla de 120+ unidades y cobertura en 32 estados.' },
];

export default function About() {
  const { t } = useTranslation();
  const values = t('about.valuesItems', { returnObjects: true });

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-crimson-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{t('about.title')}</h1>
            <p className="mt-4 text-lg text-steel-400">{t('about.subtitle')}</p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-steel-200"
          >
            {t('about.story')}
          </motion.p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <GlassCard>
              <Target className="h-8 w-8 text-crimson-400" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t('about.mission')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-400">{t('about.missionText')}</p>
            </GlassCard>
            <GlassCard>
              <Eye className="h-8 w-8 text-crimson-400" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t('about.vision')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-400">{t('about.visionText')}</p>
            </GlassCard>
            <GlassCard>
              <HeartHandshake className="h-8 w-8 text-crimson-400" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t('about.values')}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-steel-400">
                {values.map((v, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-crimson-500" /> {v}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          {/* Timeline */}
          <h2 className="mt-20 text-center font-display text-3xl font-extrabold">{t('about.timelineTitle')}</h2>
          <div className="relative mx-auto mt-10 max-w-3xl">
            <span className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2" />
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative mb-8 flex md:w-1/2 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:ml-auto md:pl-10'} pl-12 md:pl-0 ${i % 2 === 1 ? 'md:pl-10' : ''}`}
              >
                <span className={`absolute top-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-crimson-600 bg-ink-900 text-[10px] font-bold text-crimson-400 ${i % 2 === 0 ? 'left-0 md:left-auto md:-right-4' : 'left-0 md:-left-4'}`}>
                  {m.year.slice(2)}
                </span>
                <div className="glass rounded-2xl p-4">
                  <p className="font-display text-lg font-bold text-crimson-400">{m.year}</p>
                  <p className="mt-1 text-sm text-steel-300">{m.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

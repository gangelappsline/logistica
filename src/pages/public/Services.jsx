import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Truck, Boxes, Landmark, Warehouse, Home, Radar, ArrowRight, Check, ChevronDown, Anchor, FileCheck2, Route, PackageCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';
import { marketingCopy } from '../../data/marketingCopy';

const ICONS = [Landmark, Truck, Warehouse, Boxes, Route, Home];
const PROCESS_ICONS = [FileCheck2, Anchor, Landmark, Warehouse, Truck, PackageCheck];

export default function Services() {
  const { i18n } = useTranslation();
  const copy = marketingCopy[i18n.language?.startsWith('en') ? 'en' : 'es'];
  const [expanded, setExpanded] = useState(0);

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-crimson-600/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson-500/20 bg-crimson-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-300">
              <Radar className="h-3.5 w-3.5" /> Manzanillo · México
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{copy.services.title}</h1>
            <p className="mt-4 text-lg text-steel-300">{copy.services.subtitle}</p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-steel-400">{copy.services.intro}</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {copy.services.items.map((service, i) => {
              const Icon = ICONS[i];
              const open = expanded === i;
              return (
                <motion.article key={service.title} layout className="glass-card overflow-hidden rounded-2xl">
                  <div className="p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-800 text-white shadow-glow">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-crimson-300">0{i + 1} / 06</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-white">{service.title}</h2>
                    <p className="mt-2 min-h-12 text-sm leading-relaxed text-steel-300">{service.subtitle}</p>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`service-detail-${i}`}
                      onClick={() => setExpanded(open ? -1 : i)}
                      className="mt-5 flex w-full items-center justify-between border-t border-white/10 pt-4 text-left text-sm font-semibold text-white transition hover:text-crimson-300"
                    >
                      <span>{open ? (i18n.language.startsWith('en') ? 'Close details' : 'Cerrar detalles') : (i18n.language.startsWith('en') ? 'Explore service' : 'Conocer el servicio')}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180 text-crimson-400' : ''}`} />
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`service-detail-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 border-t border-white/10 bg-ink-950/35 px-6 pb-6 pt-5">
                          {service.paragraphs.map((paragraph, n) => <p key={n} className="text-sm leading-relaxed text-steel-300">{paragraph}</p>)}
                          <ul className="space-y-2 pt-1">
                            {service.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-steel-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson-400"/><span>{feature}</span></li>)}
                          </ul>
                          <Link to="/contacto" className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-crimson-300 transition hover:gap-3 hover:text-crimson-200">
                            {service.cta} <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link to="/contacto" className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 font-semibold text-white shadow-glow transition hover:bg-crimson-500">
              {copy.services.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-ink-950/60 py-20">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson-400">{i18n.language.startsWith('en') ? 'From port to destination' : 'Del puerto al destino'}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">{copy.process.title}</h2>
            <p className="mt-3 text-steel-400">{copy.process.subtitle}</p>
          </div>
          <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.process.steps.map((step, i) => {
              const Icon = PROCESS_ICONS[i];
              return <GlassCard key={step.title} className="relative p-5">
                <div className="flex items-center justify-between"><span className="font-display text-3xl font-extrabold text-white/15">0{i + 1}</span><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-400"><Icon className="h-5 w-5"/></span></div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">{step.text}</p>
              </GlassCard>;
            })}
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-relaxed text-steel-500">{copy.process.note}</p>
        </div>
      </section>
    </PageTransition>
  );
}

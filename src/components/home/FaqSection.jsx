import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { cn } from '../../utils/cn';

export default function FaqSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'es';
  const faqs = FAQS[lang] || FAQS.es;
  const [category, setCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = useMemo(() => {
    const cats = ['all', ...new Set(faqs.map((f) => f.category))];
    return cats;
  }, [faqs]);

  const visible = category === 'all' ? faqs : faqs.filter((f) => f.category === category);

  const pickCategory = (cat) => {
    setCategory(cat);
    setOpenIndex(0);
  };

  return (
    <section id="faq" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Intro / sticky side */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-steel-200">
                <HelpCircle className="h-3.5 w-3.5 text-crimson-400" />
                {t('faq.badge')}
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('faq.title')}</h2>
              <p className="mt-3 text-steel-400">{t('faq.subtitle')}</p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-ink-800/80 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-400">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-base font-bold text-white">{t('faq.stillHave')}</p>
                <p className="mt-1 text-sm text-steel-400">{t('faq.stillHaveText')}</p>
                <Link
                  to="/contacto"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-crimson-500"
                >
                  {t('faq.cta')} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => pickCategory(cat)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-semibold transition',
                    category === cat
                      ? 'border-crimson-500 bg-crimson-600 text-white shadow-glow'
                      : 'border-white/15 bg-white/5 text-steel-300 hover:border-white/30 hover:text-white'
                  )}
                >
                  {t(`faq.categories.${cat}`) || cat}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              <AnimatePresence mode="popLayout">
                {visible.map((faq, i) => {
                  const open = openIndex === i;
                  return (
                    <motion.div
                      key={`${faq.category}-${faq.q}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className={cn(
                        'overflow-hidden rounded-2xl border transition-colors',
                        open ? 'border-crimson-500/40 bg-ink-800' : 'border-white/10 bg-ink-800/60 hover:border-white/20'
                      )}
                    >
                      <button
                        onClick={() => setOpenIndex(open ? -1 : i)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="flex items-start gap-3">
                          <span className={cn('mt-0.5 hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:block', open ? 'bg-crimson-600/20 text-crimson-300' : 'bg-white/10 text-steel-400')}>
                            {t(`faq.categories.${faq.category}`) || faq.category}
                          </span>
                          <span className={cn('font-semibold', open ? 'text-white' : 'text-steel-100')}>{faq.q}</span>
                        </span>
                        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
                          <ChevronDown className={cn('h-5 w-5', open ? 'text-crimson-400' : 'text-steel-400')} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-steel-300">{faq.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

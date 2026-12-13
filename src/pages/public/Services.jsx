import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Truck, Boxes, Landmark, Warehouse, Home, Snowflake, ArrowRight } from 'lucide-react';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';

const ICONS = [Truck, Boxes, Landmark, Warehouse, Home, Snowflake];

export default function Services() {
  const { t } = useTranslation();
  const items = t('services.items', { returnObjects: true });

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-crimson-600/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {t('services.title')}
            </h1>
            <p className="mt-4 text-lg text-steel-400">{t('services.subtitle')}</p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <GlassCard key={i} className="group">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson-600 to-crimson-800 text-white shadow-glow transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-400">{s.text}</p>
                  <Link
                    to="/contacto"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-400 transition hover:gap-2.5 hover:text-crimson-300"
                  >
                    {t('services.cta')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

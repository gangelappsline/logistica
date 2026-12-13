import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, MapPin, CalendarDays, Weight, PackageCheck, Truck } from 'lucide-react';
import { findShipment } from '../../data/mockData';
import TrackingTimeline from '../../components/TrackingTimeline';
import { GlassCard } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import PageTransition from '../../components/PageTransition';

export default function Track() {
  const { guide } = useParams();
  const { t } = useTranslation();
  const shipment = findShipment(guide);

  if (!shipment) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-xl px-4 pb-24 pt-40 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-crimson-600/15 text-crimson-400"><PackageCheck className="h-8 w-8" /></span>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">{t('tracking.notFound')}</h1>
          <p className="mt-2 text-steel-400">{guide}</p>
          <Link to="/" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-crimson-400 hover:text-crimson-300"><ArrowLeft className="h-4 w-4" /> {t('tracking.back')}</Link>
        </section>
      </PageTransition>
    );
  }

  const current = shipment.timeline[shipment.currentStep];
  const statusTone = current.status === 'delivered' ? 'green' : 'amber';

  return (
    <PageTransition>
      <section className="relative min-h-screen overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0 bg-dots opacity-25" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-steel-400 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> {t('tracking.back')}</Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson-400">Logística Rodríguez · Tracking</p>
              <h1 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">{shipment.id}</h1>
            </div>
            <Badge tone={statusTone}>{t(`status.${current.status}`)}</Badge>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-2">
              <GlassCard>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-400"><Truck className="h-5 w-5" /></span>
                  <div><p className="text-xs uppercase tracking-wider text-steel-400">{t('tracking.origin')} → {t('tracking.destination')}</p><p className="font-semibold text-white">{shipment.origin} → {shipment.destination}</p></div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div><p className="flex items-center gap-1.5 text-xs text-steel-400"><CalendarDays className="h-3.5 w-3.5" /> {t('tracking.eta')}</p><p className="mt-1 text-sm font-semibold text-white">{shipment.eta}</p></div>
                  <div><p className="flex items-center gap-1.5 text-xs text-steel-400"><Weight className="h-3.5 w-3.5" /> {t('tracking.weight')}</p><p className="mt-1 text-sm font-semibold text-white">{shipment.weight}</p></div>
                </div>
              </GlassCard>

              <div className="rounded-2xl border border-white/10 bg-ink-800 p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-steel-400"><MapPin className="h-4 w-4 text-crimson-400" /> Ubicación GPS</p>
                <div className="relative mt-4 flex h-40 items-center justify-center overflow-hidden rounded-xl bg-ink-900 bg-grid">
                  <div className="absolute inset-0 bg-gradient-to-br from-crimson-900/20 to-transparent" />
                  <div className="relative flex items-center gap-2 rounded-full bg-crimson-600 px-4 py-2 text-xs font-bold text-white shadow-glow"><span className="h-2 w-2 animate-pulse rounded-full bg-white" />{current.location}</div>
                </div>
                <p className="mt-3 text-xs text-steel-500">Actualizado en tiempo real · Unidad LR-042</p>
              </div>
            </div>

            <GlassCard className="lg:col-span-3">
              <h2 className="mb-6 font-display text-xl font-bold">{t('dash.progress')}</h2>
              <TrackingTimeline shipment={shipment} />
            </GlassCard>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

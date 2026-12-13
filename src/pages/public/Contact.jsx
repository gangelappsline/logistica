import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Navigation } from 'lucide-react';
import { Input, Textarea } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { GlassCard } from '../../components/ui/Card';
import PageTransition from '../../components/PageTransition';

export default function Contact() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    window.setTimeout(() => setSent(false), 7000);
  };

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{t('contact.title')}</h1>
            <p className="mt-4 text-lg text-steel-400">{t('contact.subtitle')}</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            <form onSubmit={submit} className="space-y-5 lg:col-span-3">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label={t('contact.name')} placeholder="María Rodríguez" required />
                <Input label={t('contact.email')} type="email" placeholder="nombre@empresa.mx" required />
              </div>
              <Input label={t('contact.phone')} type="tel" placeholder="+52 314 000 0000" />
              <Textarea label={t('contact.message')} placeholder={t('contact.subtitle')} required />
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg">{t('contact.send')}</Button>
                {sent && (
                  <p className="flex items-center gap-2 text-sm text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> {t('contact.sent')}
                  </p>
                )}
              </div>
            </form>

            <div className="space-y-5 lg:col-span-2">
              <GlassCard>
                <h2 className="font-display text-lg font-bold text-white">{t('contact.office')}</h2>
                <ul className="mt-5 space-y-4 text-sm text-steel-300">
                  <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-crimson-400" /><span>{t('contact.address')}</span></li>
                  <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-crimson-400" /><a href="tel:+523143321098" className="hover:text-white">+52 (314) 332 1098</a></li>
                  <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-crimson-400" /><a href="mailto:contacto@logisticarodriguez.mx" className="hover:text-white">contacto@logisticarodriguez.mx</a></li>
                  <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-crimson-400" /><span>{t('contact.hours')}</span></li>
                </ul>
              </GlassCard>

              <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-br from-crimson-900/40 via-transparent to-ink-900/80" />
                <div className="relative text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-crimson-600 shadow-glow"><MapPin className="h-6 w-6 text-white" /></span>
                  <p className="mt-3 text-sm font-semibold text-white">{t('contact.mapNote')}</p>
                  <a href="https://maps.google.com/?q=Puerto+de+Manzanillo+Mexico" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-crimson-400 hover:text-crimson-300">
                    <Navigation className="h-3.5 w-3.5" /> Google Maps
                  </a>
                </div>
                <div className="absolute left-5 top-6 h-2 w-2 rounded-full bg-crimson-500" />
                <div className="absolute bottom-7 right-8 h-3 w-3 rounded-full bg-crimson-500/60" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-steel-400">{t('footer.tagline')}</p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{t('nav.services')}</h4>
          <ul className="space-y-2 text-sm text-steel-400">
            <li><Link to="/servicios" className="transition hover:text-crimson-400">FTL · LTL</Link></li>
            <li><Link to="/servicios" className="transition hover:text-crimson-400">{t('services.items.2.name')}</Link></li>
            <li><Link to="/servicios" className="transition hover:text-crimson-400">{t('services.items.3.name')}</Link></li>
            <li><Link to="/servicios" className="transition hover:text-crimson-400">{t('services.items.4.name')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{t('contact.office')}</h4>
          <ul className="space-y-3 text-sm text-steel-400">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" /> {t('contact.address')}</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" /> +52 (314) 332 1098</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" /> contacto@logisticarodriguez.mx</li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" /> {t('contact.hours')}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-steel-500">
        © {new Date().getFullYear()} Logística Rodríguez S.A. de C.V. · {t('footer.rights')}
      </div>
    </footer>
  );
}

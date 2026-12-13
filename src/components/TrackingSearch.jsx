import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { PackageSearch, ArrowRight, AlertCircle } from 'lucide-react';
import { findShipment } from '../data/mockData';
import TrackingTimeline from './TrackingTimeline';

/**
 * Prominent tracking search — used in the Home hero and the client dashboard.
 * On submit it navigates to the public tracking page (/track/:guide).
 */
export default function TrackingSearch({ large = false, className = '' }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [guide, setGuide] = useState('');
  const [error, setError] = useState(false);
  const [preview, setPreview] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const found = findShipment(guide);
    if (!found) {
      setError(true);
      setPreview(null);
      return;
    }
    setError(false);
    setPreview(found);
    navigate(`/track/${found.id}`);
  };

  return (
    <div className={className}>
      <form onSubmit={submit} className="glass flex items-center gap-2 rounded-2xl p-2 shadow-glass">
        <PackageSearch className="ml-2 h-5 w-5 shrink-0 text-crimson-400" />
        <input
          value={guide}
          onChange={(e) => { setGuide(e.target.value); setError(false); }}
          placeholder={t('tracking.placeholder')}
          className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-white placeholder-steel-400 outline-none sm:text-base"
          aria-label={t('tracking.title')}
        />
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className={cnBtn(large)}
        >
          {t('tracking.button')} <ArrowRight className="h-4 w-4" />
        </motion.button>
      </form>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-2 text-sm text-crimson-400"
          >
            <AlertCircle className="h-4 w-4" /> {t('tracking.notFound')}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="mt-3 text-xs text-steel-400">{t('tracking.hint')}</p>

      {/* Inline preview (also available on the dedicated tracking page) */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass-dark mt-6 rounded-2xl p-6"
          >
            <TrackingTimeline shipment={preview} compact />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function cnBtn(large) {
  return `inline-flex shrink-0 items-center gap-2 rounded-xl bg-crimson-600 font-semibold text-white shadow-glow transition hover:bg-crimson-500 ${
    large ? 'px-6 py-3.5 text-base' : 'px-5 py-2.5 text-sm'
  }`;
}

import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowLeftRight, Calculator, Check, Clock, Copy, Mail, Package, Route, Scale } from 'lucide-react';
import CityAutocomplete from './CityAutocomplete';
import { CARGO_TYPES, SERVICE_MODES, cityLabel, estimateQuote } from '../../data/logistics';
import { cn, money } from '../../utils/cn';

const EMPTY = { length: '', width: '', height: '', weight: '', packages: '1' };

export default function QuoteSection() {
  const { t } = useTranslation();
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [cargoType, setCargoType] = useState('general');
  const [serviceMode, setServiceMode] = useState('ftl');
  const [insurance, setInsurance] = useState(false);
  const [dims, setDims] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const setDim = (key, value) => setDims((d) => ({ ...d, [key]: value.replace(/[^\d.]/g, '') }));

  const swap = () => {
    setOrigin(destination);
    setDestination(origin);
    setResult(null);
  };

  const validate = () => {
    const errs = {};
    if (!origin || !destination) errs.cities = t('quote.errors.pickCities');
    else if (origin.name === destination.name) errs.cities = t('quote.errors.sameCity');
    const w = Number(dims.weight);
    if (!Number.isFinite(w) || w <= 0) errs.weight = t('quote.errors.weight');
    const anyDim = dims.length || dims.width || dims.height;
    if (anyDim && (!Number(dims.length) || !Number(dims.width) || !Number(dims.height))) {
      errs.dimensions = t('quote.errors.dimensions');
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const calculate = (e) => {
    e.preventDefault();
    if (!validate()) {
      setResult(null);
      return;
    }
    const quote = estimateQuote({
      origin,
      destination,
      weightKg: dims.weight,
      lengthCm: dims.length,
      widthCm: dims.width,
      heightCm: dims.height,
      cargoType,
      serviceMode,
      insurance,
      packages: dims.packages,
    });
    setResult(quote);
    setCopied(false);
  };

  const summaryText = useMemo(() => {
    if (!result) return '';
    return [
      `${t('quote.origin')}: ${cityLabel(origin)}`,
      `${t('quote.destination')}: ${cityLabel(destination)}`,
      `${t('quote.distance')}: ${result.distanceKm.toLocaleString('es-MX')} km · ${t('quote.transit')}: ${result.transitDays} ${t('quote.days')}`,
      `${t('quote.chargeable')}: ${result.chargeableKg} kg (${result.packages} ${t('quote.packages')})`,
      `${t('quote.total')}: ${money(result.total)} MXN`,
    ].join('\n');
  }, [result, origin, destination, t]);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailto = result
    ? `mailto:contacto@logisticarodriguez.mx?subject=${encodeURIComponent(`Cotización ${origin.name} → ${destination.name}`)}&body=${encodeURIComponent(summaryText)}`
    : '#';

  return (
    <section id="cotizador" className="relative scroll-mt-24 border-y border-white/10 bg-ink-950/60 py-20">
      <div className="absolute inset-0 bg-dots opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-steel-200">
            <Calculator className="h-3.5 w-3.5 text-crimson-400" />
            {t('quote.badge')}
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('quote.title')}</h2>
          <p className="mt-3 text-steel-400">{t('quote.subtitle')}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* ── Form ── */}
          <form onSubmit={calculate} className="rounded-2xl border border-white/10 bg-ink-800/80 p-6 shadow-card sm:p-8 lg:col-span-3">
            {/* Origin / destination */}
            <div className="relative grid gap-4 sm:grid-cols-2">
              <CityAutocomplete
                value={origin}
                onChange={(c) => { setOrigin(c); setResult(null); }}
                label={t('quote.origin')}
                placeholder={t('quote.originPlaceholder')}
                exclude={destination?.name}
                hint={t('quote', { returnObjects: true })}
                error={!!errors.cities}
              />
              <CityAutocomplete
                value={destination}
                onChange={(c) => { setDestination(c); setResult(null); }}
                label={t('quote.destination')}
                placeholder={t('quote.destinationPlaceholder')}
                exclude={origin?.name}
                hint={t('quote', { returnObjects: true })}
                error={!!errors.cities}
              />
              <button
                type="button"
                onClick={swap}
                aria-label={t('quote.swap')}
                title={t('quote.swap')}
                className="absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink-800 text-crimson-400 shadow-glass transition hover:border-crimson-500 hover:text-white sm:flex"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={swap}
              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-crimson-400 hover:text-crimson-300 sm:hidden"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" /> {t('quote.swap')}
            </button>
            {errors.cities && <p className="mt-2 text-sm text-crimson-400">{errors.cities}</p>}

            {/* Cargo + mode */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="cargoType">{t('quote.cargoType')}</label>
                <select
                  id="cargoType"
                  value={cargoType}
                  onChange={(e) => setCargoType(e.target.value)}
                  className="input appearance-none [&>option]:bg-ink-800"
                >
                  {CARGO_TYPES.map((c) => (
                    <option key={c.id} value={c.id}>{t(`quote.cargoTypes.${c.id}`)}</option>
                  ))}
                </select>
              </div>
              <div>
                <span className="label">{t('quote.serviceMode')}</span>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICE_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setServiceMode(m.id)}
                      aria-pressed={serviceMode === m.id}
                      className={cn(
                        'rounded-xl border px-3 py-3 text-sm font-semibold transition',
                        serviceMode === m.id
                          ? 'border-crimson-500 bg-crimson-600/20 text-white'
                          : 'border-white/15 bg-white/5 text-steel-300 hover:border-white/30'
                      )}
                    >
                      {t(m.id === 'ftl' ? 'quote.ftl' : 'quote.ltl')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Weight + dimensions */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="weight">{t('quote.weight')}</label>
                <input
                  id="weight"
                  inputMode="decimal"
                  value={dims.weight}
                  onChange={(e) => setDim('weight', e.target.value)}
                  placeholder="1,000"
                  className={cn('input', errors.weight && 'border-crimson-500')}
                />
                {errors.weight && <p className="mt-1.5 text-xs text-crimson-400">{errors.weight}</p>}
              </div>
              <div>
                <label className="label" htmlFor="packages">{t('quote.packages')}</label>
                <input
                  id="packages"
                  inputMode="numeric"
                  value={dims.packages}
                  onChange={(e) => setDim('packages', e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="1"
                  className="input"
                />
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="label">{t('quote.length')} × {t('quote.width')} × {t('quote.height')}</legend>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: 'length', label: t('quote.length'), ph: '120' },
                  { key: 'width', label: t('quote.width'), ph: '100' },
                  { key: 'height', label: t('quote.height'), ph: '90' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="sr-only" htmlFor={f.key}>{f.label}</label>
                    <input
                      id={f.key}
                      inputMode="decimal"
                      value={dims[f.key]}
                      onChange={(e) => setDim(f.key, e.target.value)}
                      placeholder={f.ph}
                      className={cn('input text-center', errors.dimensions && 'border-crimson-500')}
                    />
                  </div>
                ))}
              </div>
              {errors.dimensions && <p className="mt-1.5 text-xs text-crimson-400">{errors.dimensions}</p>}
            </fieldset>

            <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <input
                type="checkbox"
                checked={insurance}
                onChange={(e) => setInsurance(e.target.checked)}
                className="h-4 w-4 rounded accent-[#c1121f]"
              />
              <span className="text-sm text-steel-200">{t('quote.insurance')}</span>
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 font-semibold text-white shadow-glow transition hover:bg-crimson-500"
            >
              <Calculator className="h-4 w-4" /> {t('quote.calculate')}
            </button>
          </form>

          {/* ── Result ── */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-2xl border border-crimson-500/30 bg-ink-800 p-6 shadow-glow sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-white">{t('quote.resultTitle')}</h3>
                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-400">
                      <Check className="h-3 w-3" /> OK
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-steel-300">
                    {cityLabel(origin)} <ArrowRight className="inline h-3.5 w-3.5 text-crimson-400" /> {cityLabel(destination)}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-white/5 p-3">
                      <Route className="mx-auto h-4 w-4 text-crimson-400" />
                      <p className="mt-1.5 text-sm font-bold text-white">{result.distanceKm.toLocaleString('es-MX')} km</p>
                      <p className="text-[11px] text-steel-400">{t('quote.distance')}</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3">
                      <Clock className="mx-auto h-4 w-4 text-crimson-400" />
                      <p className="mt-1.5 text-sm font-bold text-white">{result.transitDays} {t('quote.days')}</p>
                      <p className="text-[11px] text-steel-400">{t('quote.transit')}</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3">
                      <Scale className="mx-auto h-4 w-4 text-crimson-400" />
                      <p className="mt-1.5 text-sm font-bold text-white">{result.chargeableKg} kg</p>
                      <p className="text-[11px] text-steel-400">{t('quote.chargeable')}</p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                    <div className="flex justify-between text-steel-300"><dt>{t('quote.baseFare')}</dt><dd className="font-semibold text-white">{money(result.baseFare)}</dd></div>
                    <div className="flex justify-between text-steel-300"><dt>{t('quote.distanceCost')}</dt><dd className="font-semibold text-white">{money(result.distanceCost)}</dd></div>
                    <div className="flex justify-between text-steel-300"><dt>{t('quote.weightCost')}</dt><dd className="font-semibold text-white">{money(result.weightCost)}</dd></div>
                    {result.insuranceCost > 0 && (
                      <div className="flex justify-between text-steel-300"><dt>{t('quote.insuranceCost')}</dt><dd className="font-semibold text-white">{money(result.insuranceCost)}</dd></div>
                    )}
                    {result.volumetricKg > 0 && (
                      <div className="flex justify-between text-xs text-steel-500"><dt>{t('quote.volumetric')}</dt><dd>{result.volumetricKg} kg</dd></div>
                    )}
                  </dl>

                  <div className="mt-5 flex items-end justify-between rounded-xl bg-crimson-600/15 px-4 py-3">
                    <span className="text-sm font-semibold text-steel-200">{t('quote.total')}</span>
                    <span className="font-display text-2xl font-extrabold text-white">{money(result.total)} <span className="text-xs font-semibold text-steel-400">MXN</span></span>
                  </div>
                  <p className="mt-3 text-xs text-steel-500">{t('quote.validity')}</p>
                  <p className="mt-1 text-xs leading-relaxed text-steel-500">{t('quote.disclaimer')}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-xl bg-crimson-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-crimson-500">
                      <Mail className="h-4 w-4" /> {t('quote.ctaContact')}
                    </a>
                    <button type="button" onClick={copySummary} className="glass inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      {copied ? t('quote.copied') : t('quote.copySummary')}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-ink-800/50 p-8 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson-600/15 text-crimson-400">
                    <Package className="h-7 w-7" />
                  </span>
                  <p className="mt-4 font-display text-base font-bold text-white">{t('quote.resultTitle')}</p>
                  <p className="mt-1 max-w-xs text-sm text-steel-400">{t('quote.subtitle')}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

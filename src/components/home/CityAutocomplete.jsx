import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, MapPin, Search } from 'lucide-react';
import { cityLabel, searchCities } from '../../data/logistics';
import { cn } from '../../utils/cn';

/**
 * City picker with autocomplete: type to filter the list, click or use
 * arrow keys + Enter to select. Props: value (city|null), onChange,
 * label, placeholder, exclude (city name to hide), hint, error.
 */
export default function CityAutocomplete({ value, onChange, label, placeholder, exclude, hint, error }) {
  const [query, setQuery] = useState(value ? cityLabel(value) : '');
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listId = useId();

  const results = searchCities(query, exclude);

  // Keep the input in sync when the value changes externally (e.g. swap).
  useEffect(() => {
    setQuery(value ? cityLabel(value) : '');
  }, [value]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => setHighlight(0), [query]);

  const select = (city) => {
    onChange(city);
    setQuery(cityLabel(city));
    setOpen(false);
    inputRef.current?.blur();
  };

  const onKeyDown = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[highlight]) select(results[highlight]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      {label && <label className="label">{label}</label>}
      <div
        className={cn(
          'flex items-center gap-2 rounded-xl border bg-white/5 px-3 transition focus-within:border-crimson-500 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-crimson-600/30',
          error ? 'border-crimson-500' : 'border-white/15'
        )}
      >
        <MapPin className="h-4 w-4 shrink-0 text-crimson-400" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (value && e.target.value !== cityLabel(value)) onChange(null);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={results[highlight] ? `${listId}-${highlight}` : undefined}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white placeholder-steel-400 outline-none"
        />
        {value ? (
          <Check className="h-4 w-4 shrink-0 text-emerald-400" />
        ) : (
          <ChevronDown className={cn('h-4 w-4 shrink-0 text-steel-400 transition-transform', open && 'rotate-180')} />
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 overflow-auto rounded-xl border border-white/15 bg-ink-800 p-1.5 shadow-glass"
          >
            {results.length === 0 && (
              <li className="flex items-center gap-2 px-3 py-3 text-sm text-steel-400">
                <Search className="h-4 w-4" /> {hint?.noResults || 'Sin resultados'}
              </li>
            )}
            {results.map((city, i) => (
              <li key={city.name} role="option" aria-selected={i === highlight} id={`${listId}-${i}`}>
                <button
                  type="button"
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => select(city)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition',
                    i === highlight ? 'bg-crimson-600/20 text-white' : 'text-steel-200 hover:bg-white/5'
                  )}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{city.name}</span>
                    <span className="block text-xs text-steel-400">{city.state}</span>
                  </span>
                  <span className="shrink-0 text-xs text-steel-500">
                    {city.kmFromManzanillo === 0 ? 'Hub' : `${city.kmFromManzanillo} km`}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      {hint?.searchHint && !value && <p className="mt-1.5 text-xs text-steel-500">{hint.searchHint}</p>}
    </div>
  );
}

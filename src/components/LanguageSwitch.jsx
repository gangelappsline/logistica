import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { cn } from '../utils/cn';

export default function LanguageSwitch({ className }) {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const set = (l) => {
    i18n.changeLanguage(l);
    localStorage.setItem('lr-lang', l);
  };

  return (
    <div className={cn('glass flex items-center gap-1 rounded-full p-1', className)}>
      <Globe className="ml-2 h-4 w-4 text-steel-300" />
      {['es', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => set(l)}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all',
            lang === l ? 'bg-crimson-600 text-white shadow' : 'text-steel-300 hover:text-white'
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

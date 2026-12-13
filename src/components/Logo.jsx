import { Link } from 'react-router-dom';
import { Truck } from 'lucide-react';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-600 shadow-glow transition-transform group-hover:scale-105">
        <Truck className="h-6 w-6 text-white" strokeWidth={2.2} />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-white ring-2 ring-ink-900" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-extrabold tracking-tight ${light ? 'text-ink-900' : 'text-white'}`}>
          LOGÍSTICA <span className="text-crimson-500">RODRÍGUEZ</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-steel-500' : 'text-steel-400'}`}>
          Manzanillo · México
        </span>
      </span>
    </Link>
  );
}

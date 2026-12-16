import { Link } from 'react-router-dom';
import { Truck } from 'lucide-react';
import LogoIconTransparent from '../assets/icon_transparent.webp';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-glow transition-transform group-hover:scale-105">
        <img src={LogoIconTransparent} className=''/>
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

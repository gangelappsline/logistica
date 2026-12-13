import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, LogIn, LayoutDashboard, LogOut, PackageSearch } from 'lucide-react';
import Logo from './Logo';
import LanguageSwitch from './LanguageSwitch';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/servicios', label: t('nav.services') },
    { to: '/nosotros', label: t('nav.about') },
    { to: '/contacto', label: t('nav.contact') },
  ];

  const dashPath = user?.role === 'admin' ? '/admin' : '/cliente';

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass-dark shadow-glass py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-white bg-white/10' : 'text-steel-300 hover:text-white hover:bg-white/5'
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitch />
          {user ? (
            <>
              <button
                onClick={() => navigate(dashPath)}
                className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-crimson-500"
              >
                <LayoutDashboard className="h-4 w-4" /> {t('nav.dashboard')}
              </button>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-steel-300 transition hover:text-white"
              >
                <LogOut className="h-4 w-4" /> {t('nav.logout')}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-crimson-500"
            >
              <LogIn className="h-4 w-4" /> {t('nav.login')}
            </Link>
          )}
        </div>

        <button
          className="glass rounded-xl p-2.5 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark mx-4 mt-3 overflow-hidden rounded-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-3 text-sm font-medium',
                      isActive ? 'bg-white/10 text-white' : 'text-steel-300'
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center gap-3 border-t border-white/10 pt-3">
                <LanguageSwitch />
                {user ? (
                  <button
                    onClick={() => { setOpen(false); navigate(dashPath); }}
                    className="flex-1 rounded-xl bg-crimson-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    {t('nav.dashboard')}
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-crimson-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <PackageSearch className="h-4 w-4" /> {t('nav.login')}
                  </Link>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

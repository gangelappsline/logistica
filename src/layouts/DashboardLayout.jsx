import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Route, Truck, UserRound, Settings,
  Package, MapPin, CreditCard, User, Menu, X, LogOut, Search, Bell, ChevronLeft, ChevronRight,
} from 'lucide-react';
import Logo from '../components/Logo';
import LanguageSwitch from '../components/LanguageSwitch';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const ADMIN_MENU = [
  { to: '/admin', icon: LayoutDashboard, key: 'dash.overview', end: true },
  { to: '/admin/clientes', icon: Users, key: 'dash.clients' },
  { to: '/admin/viajes', icon: Route, key: 'dash.trips' },
  { to: '/admin/flotilla', icon: Truck, key: 'dash.fleet' },
  { to: '/admin/personal', icon: UserRound, key: 'dash.staff' },
  { to: '/admin/configuracion', icon: Settings, key: 'dash.settings' },
];

const CLIENT_MENU = [
  { to: '/cliente', icon: Package, key: 'dash.shipments', end: true },
  { to: '/cliente/rastreo', icon: MapPin, key: 'dash.tracking' },
  { to: '/cliente/pagos', icon: CreditCard, key: 'dash.payments' },
  { to: '/cliente/perfil', icon: User, key: 'dash.profile' },
];

export default function DashboardLayout() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = user?.role === 'admin' ? ADMIN_MENU : CLIENT_MENU;
  const base = user?.role === 'admin' ? '/admin' : '/cliente';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebar = (isMobile = false) => (
    <div className="flex h-full flex-col">
      <div className={cn('flex items-center justify-between px-4 py-5', collapsed && !isMobile && 'justify-center px-2')}>
        {(!collapsed || isMobile) && <Logo />}
        {!isMobile && (
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="rounded-lg p-1.5 text-steel-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all',
                isActive
                  ? 'bg-crimson-600 text-white shadow-glow'
                  : 'text-steel-300 hover:bg-white/5 hover:text-white',
                collapsed && !isMobile && 'justify-center px-2'
              )
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {(!collapsed || isMobile) && <span>{t(item.key)}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          onClick={handleLogout}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-steel-300 transition hover:bg-white/5 hover:text-white',
            collapsed && !isMobile && 'justify-center px-2'
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {(!collapsed || isMobile) && <span>{t('nav.logout')}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-950">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden border-r border-white/10 bg-ink-900/90 backdrop-blur-xl transition-all duration-300 md:block',
          collapsed ? 'w-20' : 'w-72'
        )}
      >
        {sidebar()}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-ink-900 md:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-5 rounded-lg p-1.5 text-steel-400 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebar(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className={cn('transition-all duration-300', collapsed ? 'md:pl-20' : 'md:pl-72')}>
        {/* Glass topbar */}
        <header className="glass-dark sticky top-0 z-30 flex items-center gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <input
              placeholder={t('dash.search')}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-steel-400 outline-none transition focus:border-crimson-500"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <LanguageSwitch />
            <button className="relative rounded-xl p-2.5 text-steel-300 transition hover:bg-white/10 hover:text-white" aria-label="Notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-crimson-500" />
            </button>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crimson-600 font-display text-sm font-bold text-white">
                {user?.name?.charAt(0) || 'U'}
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs uppercase tracking-wider text-crimson-400">
                  {user?.role === 'admin' ? 'Admin' : 'Cliente'}
                </p>
              </div>
            </div>
          </div>
        </header>

        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}

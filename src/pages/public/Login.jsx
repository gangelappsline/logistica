import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LockKeyhole, ArrowLeft, AlertCircle, ShieldCheck, PackageCheck } from 'lucide-react';
import Logo from '../../components/Logo';
import LanguageSwitch from '../../components/LanguageSwitch';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { t } = useTranslation();
  const { login, quickLogin, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  if (isAuthenticated) return <Navigate to={user.role === 'admin' ? '/admin' : '/cliente'} replace />;

  const redirect = location.state?.from?.pathname;
  const goToRole = (role) => navigate(redirect || (role === 'admin' ? '/admin' : '/cliente'), { replace: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(identifier, password);
    if (!success) {
      setError(true);
      return;
    }
    const role = identifier.toLowerCase().includes('admin') ? 'admin' : 'client';
    goToRole(role);
  };

  const handleQuick = (role) => {
    quickLogin(role);
    goToRole(role);
  };

  return (
    <div className="min-h-screen bg-ink-950 lg:grid lg:grid-cols-2">
      {/* Visual panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src="/hero-port.jpg" alt="Puerto de Manzanillo" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950/85 via-ink-950/55 to-crimson-900/30" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex h-full min-h-screen flex-col justify-between p-12 xl:p-16">
          <Logo />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-steel-200 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Operación en tiempo real
            </span>
            <h1 className="mt-7 max-w-xl font-display text-5xl font-extrabold leading-tight text-white xl:text-6xl">
              Logística inteligente.<br /><span className="text-gradient">Control total.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-steel-300">Seguimiento de envíos, gestión de crédito y control de flotilla en una sola plataforma.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              {[
                { icon: PackageCheck, label: 'Trazabilidad 24/7' },
                { icon: ShieldCheck, label: 'Datos protegidos' },
              ].map((item) => (
                <span key={item.label} className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-steel-200"><item.icon className="h-4 w-4 text-crimson-400" />{item.label}</span>
              ))}
            </div>
          </div>
          <p className="text-xs text-steel-500">© {new Date().getFullYear()} Logística Rodríguez · Manzanillo, México</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-10">
        <div className="absolute right-5 top-5"><LanguageSwitch /></div>
        <div className="absolute left-5 top-5 lg:hidden"><Logo /></div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-steel-400 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {t('login.back')}
          </Link>
          <div className="mb-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-600/15 text-crimson-400"><LockKeyhole className="h-6 w-6" /></span>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-white">{t('login.title')}</h1>
            <p className="mt-2 text-steel-400">{t('login.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label" htmlFor="identifier">{t('login.identifier')}</label>
              <input id="identifier" type="text" autoComplete="username" required value={identifier} onChange={(e) => { setIdentifier(e.target.value); setError(false); }} placeholder="nombre@empresa.mx" className="input" />
            </div>
            <div>
              <label className="label" htmlFor="password">{t('login.password')}</label>
              <div className="relative">
                <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => { setPassword(e.target.value); setError(false); }} placeholder="••••••••" className="input pr-12" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 hover:text-white" aria-label="Toggle password">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            {error && <p className="flex items-center gap-2 text-sm text-crimson-400"><AlertCircle className="h-4 w-4" />{t('login.error')}</p>}
            <Button type="submit" size="lg" className="w-full">{t('login.button')}</Button>
          </form>

          <div className="my-7 flex items-center gap-4"><span className="h-px flex-1 bg-white/10" /><span className="text-xs uppercase tracking-wider text-steel-500">{t('login.demo')}</span><span className="h-px flex-1 bg-white/10" /></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button onClick={() => handleQuick('admin')} className="glass rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:border-crimson-500/50 hover:bg-white/10">{t('login.demoAdmin')}</button>
            <button onClick={() => handleQuick('client')} className="glass rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:border-crimson-500/50 hover:bg-white/10">{t('login.demoClient')}</button>
          </div>
          <p className="mt-6 text-center text-xs text-steel-500">Demo: admin@logisticarodriguez.mx / admin123 · cliente@empresa.com / cliente123</p>
        </motion.div>
      </div>
    </div>
  );
}

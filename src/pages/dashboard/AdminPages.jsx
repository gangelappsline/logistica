import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Plus, Search, MoreHorizontal, Download, Truck, Users, DollarSign, CheckCircle2, X, Save, Wrench } from 'lucide-react';
import { clients as seedClients, fleet as seedFleet, staff as seedStaff, shipments, chartData, chartLabels } from '../../data/mockData';
import { money } from '../../utils/cn';
import { Card, CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Table, Row, Cell } from '../../components/ui/Table';
import { Input } from '../../components/ui/Input';

function PageTitle({ title, subtitle, action }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h1>{subtitle && <p className="mt-1 text-sm text-steel-400">{subtitle}</p>}</div>{action}</div>;
}

function StatCard({ title, value, delta, icon: Icon, tone = 'red' }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div><p className="text-sm text-steel-400">{title}</p><p className="mt-2 font-display text-3xl font-extrabold text-white">{value}</p></div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone === 'red' ? 'bg-crimson-600/15 text-crimson-400' : tone === 'green' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-sky-500/15 text-sky-400'}`}><Icon className="h-5 w-5" /></span>
      </div>
      <p className="mt-4 flex items-center gap-1 text-xs text-emerald-400"><ArrowUpRight className="h-3.5 w-3.5" /> {delta} <span className="text-steel-500">vs. mes anterior</span></p>
    </Card>
  );
}

function MiniChart({ t }) {
  const max = Math.max(...chartData);
  return (
    <Card>
      <CardHeader title={t('dash.chartTitle')} subtitle="Ene — Dic 2026" />
      <div className="px-6 pb-6">
        <div className="flex h-48 items-end gap-2 border-b border-l border-white/10 px-2">
          {chartData.map((v, i) => (
            <div key={i} className="group relative flex h-full flex-1 flex-col justify-end">
              <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded bg-ink-700 px-2 py-1 text-xs text-white group-hover:block">{v}</span>
              <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 88}%` }} transition={{ duration: 0.7, delay: i * 0.04 }} className={`w-full rounded-t-sm ${i === chartData.length - 1 ? 'bg-crimson-500' : 'bg-crimson-600/60 group-hover:bg-crimson-500'}`} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2 px-2">{chartLabels.map((l) => <span key={l} className="flex-1 text-center text-[10px] text-steel-500">{l}</span>)}</div>
      </div>
    </Card>
  );
}

export function AdminOverview() {
  const { t } = useTranslation();
  return (
    <>
      <PageTitle title={t('dash.overview')} subtitle="Operación general · Diciembre 2026" action={<Button><Download className="h-4 w-4" /> Exportar reporte</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title={t('dash.activeTrips')} value="38" delta="12.4%" icon={Truck} />
        <StatCard title={t('dash.deliveredMonth')} value="1,284" delta="8.2%" icon={CheckCircle2} tone="green" />
        <StatCard title={t('dash.revenue')} value="$8.42M" delta="18.6%" icon={DollarSign} tone="blue" />
        <StatCard title={t('dash.onTime')} value="98.6%" delta="2.1%" icon={Users} tone="green" />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-5">
        <div className="xl:col-span-3"><MiniChart t={t} /></div>
        <Card className="xl:col-span-2">
          <CardHeader title={t('dash.recentTrips')} action={<button className="text-xs font-semibold text-crimson-400 hover:text-crimson-300">{t('dash.viewAll')}</button>} />
          <div className="space-y-1 px-4 pb-4">
            {shipments.slice(0, 4).map((s, i) => (
              <div key={s.id} className="flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-white/5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-crimson-600/15 text-crimson-400"><Truck className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-white">{s.origin.split(',')[0]} → {s.destination.split(',')[0]}</p><p className="text-xs text-steel-500">{s.id} · {['Grupo Andares', 'Importadora del Pacífico', 'Alimentos Fríos', 'Autopartes Centro'][i]}</p></div>
                <Badge tone={i === 1 ? 'green' : 'amber'}>{i === 1 ? t('status.delivered') : t('status.transit')}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function Modal({ title, onClose, children }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"><motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-2xl border border-white/10 bg-ink-800 p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-bold">{title}</h2><button onClick={onClose} className="rounded-lg p-2 text-steel-400 hover:bg-white/10 hover:text-white"><X className="h-5 w-5" /></button></div>{children}</motion.div></div>;
}

export function AdminClients() {
  const { t } = useTranslation();
  const [rows, setRows] = useState(seedClients);
  const [query, setQuery] = useState('');
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', contact: '', email: '', phone: '', credit: '' });
  const filtered = useMemo(() => rows.filter((c) => `${c.name} ${c.contact} ${c.email}`.toLowerCase().includes(query.toLowerCase())), [rows, query]);
  const add = (e) => { e.preventDefault(); setRows((r) => [...r, { ...form, id: Date.now(), credit: Number(form.credit), used: 0, status: 'active' }]); setForm({ name: '', contact: '', email: '', phone: '', credit: '' }); setShow(false); };
  const remove = (id) => setRows((r) => r.filter((c) => c.id !== id));
  return <>
    <PageTitle title={t('dash.clients')} subtitle={`${rows.length} clientes registrados`} action={<Button onClick={() => setShow(true)}><Plus className="h-4 w-4" /> {t('dash.addClient')}</Button>} />
    <div className="mb-4 max-w-sm"><div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('dash.search')} className="input pl-10"/></div></div>
    <Table headers={[t('dash.company'), t('dash.name'), t('dash.email'), t('dash.credit'), t('dash.status'), t('dash.actions')]}>
      {filtered.map((c) => <Row key={c.id}><Cell><span className="font-semibold text-white">{c.name}</span></Cell><Cell>{c.contact}</Cell><Cell>{c.email}</Cell><Cell><p>{money(c.credit)}</p><p className="mt-1 text-[10px] text-steel-500">{money(c.credit - c.used)} {t('dash.available')}</p><div className="mt-1 h-1 w-20 overflow-hidden rounded bg-white/10"><div className="h-full bg-crimson-500" style={{ width: `${Math.min(100, c.used / c.credit * 100)}%` }}/></div></Cell><Cell><Badge tone={c.status === 'active' ? 'green' : 'red'}>{c.status === 'active' ? 'Activo' : 'Suspendido'}</Badge></Cell><Cell><button onClick={() => remove(c.id)} className="rounded-lg p-2 text-steel-400 hover:bg-crimson-600/15 hover:text-crimson-400" aria-label={t('dash.delete')}><MoreHorizontal className="h-5 w-5"/></button></Cell></Row>)}
    </Table>
    {show && <Modal title={t('dash.addClient')} onClose={() => setShow(false)}><form onSubmit={add} className="space-y-4"><Input label={t('dash.company')} required value={form.name} onChange={(e) => setForm({...form,name:e.target.value})}/><Input label={t('dash.name')} required value={form.contact} onChange={(e) => setForm({...form,contact:e.target.value})}/><Input label={t('dash.email')} type="email" required value={form.email} onChange={(e) => setForm({...form,email:e.target.value})}/><div className="grid grid-cols-2 gap-3"><Input label={t('dash.phone')} value={form.phone} onChange={(e) => setForm({...form,phone:e.target.value})}/><Input label={`${t('dash.credit')} (MXN)`} type="number" required value={form.credit} onChange={(e) => setForm({...form,credit:e.target.value})}/></div><div className="flex justify-end gap-2 pt-2"><Button type="button" variant="ghost" onClick={() => setShow(false)}>{t('dash.cancel')}</Button><Button type="submit"><Save className="h-4 w-4"/>{t('dash.save')}</Button></div></form></Modal>}
  </>;
}

export function AdminTrips() {
  const { t } = useTranslation();
  const [rows, setRows] = useState(shipments);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ origin: 'Manzanillo, Col.', destination: '', weight: '', eta: '' });
  const add = (e) => { e.preventDefault(); const id = `LR-2026-${Math.floor(6000+Math.random()*3999)}`; setRows((r) => [{...form,id,currentStep:0,timeline:shipments[0].timeline},...r]); setShow(false); };
  return <>
    <PageTitle title={t('dash.trips')} subtitle="Monitoreo de envíos y rutas" action={<Button onClick={() => setShow(true)}><Plus className="h-4 w-4"/>{t('dash.addTrip')}</Button>}/>
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><Card className="p-4"><p className="text-xs text-steel-400">En tránsito</p><p className="mt-1 font-display text-2xl font-bold">38</p></Card><Card className="p-4"><p className="text-xs text-steel-400">En aduana</p><p className="mt-1 font-display text-2xl font-bold">7</p></Card><Card className="p-4"><p className="text-xs text-steel-400">Entregados hoy</p><p className="mt-1 font-display text-2xl font-bold">24</p></Card></div>
    <Table headers={[t('dash.guide'),t('dash.route'),t('dash.weight'),t('tracking.eta'),t('dash.status'),t('dash.actions')]}>
      {rows.map((s,i) => <Row key={s.id}><Cell><span className="font-semibold text-white">{s.id}</span></Cell><Cell>{s.origin.split(',')[0]} → {s.destination.split(',')[0]}</Cell><Cell>{s.weight}</Cell><Cell>{s.eta}</Cell><Cell><Badge tone={i===1?'green':'amber'}>{t(i===1?'status.delivered':'status.transit')}</Badge></Cell><Cell><button className="rounded-lg p-2 text-steel-400 hover:bg-white/10 hover:text-white"><MoreHorizontal className="h-5 w-5"/></button></Cell></Row>)}
    </Table>
    {show && <Modal title={t('dash.addTrip')} onClose={() => setShow(false)}><form onSubmit={add} className="space-y-4"><Input label={t('tracking.origin')} value={form.origin} onChange={(e)=>setForm({...form,origin:e.target.value})}/><Input label={t('tracking.destination')} required value={form.destination} onChange={(e)=>setForm({...form,destination:e.target.value})}/><Input label={t('tracking.weight')} value={form.weight} onChange={(e)=>setForm({...form,weight:e.target.value})}/><Input label={t('tracking.eta')} type="date" value={form.eta} onChange={(e)=>setForm({...form,eta:e.target.value})}/><div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={()=>setShow(false)}>{t('dash.cancel')}</Button><Button type="submit">{t('dash.save')}</Button></div></form></Modal>}
  </>;
}

export function AdminFleet() {
  const { t } = useTranslation(); const [rows,setRows]=useState(seedFleet); const [show,setShow]=useState(false); const [form,setForm]=useState({id:'',type:'',driver:'—',status:'idle',km:0,nextService:''});
  const add=(e)=>{e.preventDefault();setRows(r=>[...r,form]);setShow(false);};
  return <><PageTitle title={t('dash.fleet')} subtitle="120 unidades · 84% disponibilidad" action={<Button onClick={()=>setShow(true)}><Plus className="h-4 w-4"/>{t('dash.addUnit')}</Button>}/><Table headers={[t('dash.unit'),t('dash.name'),t('dash.driver'),t('dash.status'),t('dash.maintenance'),t('dash.actions')]}>{rows.map((u)=><Row key={u.id}><Cell><span className="font-bold text-white">{u.id}</span></Cell><Cell>{u.type}</Cell><Cell>{u.driver}</Cell><Cell><Badge tone={u.status==='transit'?'green':u.status==='maintenance'?'amber':'gray'}>{u.status==='transit'?'En ruta':u.status==='maintenance'?'Mantenimiento':'Disponible'}</Badge></Cell><Cell>{u.nextService}</Cell><Cell><button className="rounded-lg p-2 text-steel-400 hover:bg-white/10"><Wrench className="h-4 w-4"/></button></Cell></Row>)}</Table>{show&&<Modal title={t('dash.addUnit')} onClose={()=>setShow(false)}><form onSubmit={add} className="space-y-4"><Input label={t('dash.unit')} required value={form.id} onChange={e=>setForm({...form,id:e.target.value})}/><Input label="Tipo de unidad" required value={form.type} onChange={e=>setForm({...form,type:e.target.value})}/><Input label={t('dash.driver')} value={form.driver} onChange={e=>setForm({...form,driver:e.target.value})}/><Input label={t('dash.maintenance')} type="date" value={form.nextService} onChange={e=>setForm({...form,nextService:e.target.value})}/><div className="flex justify-end"><Button type="submit">{t('dash.save')}</Button></div></form></Modal>}</>;
}

export function AdminStaff() {
  const { t } = useTranslation(); const [rows,setRows]=useState(seedStaff); const [show,setShow]=useState(false); const [form,setForm]=useState({name:'',role:'',email:'',phone:'',status:'active'});
  const add=(e)=>{e.preventDefault();setRows(r=>[...r,{...form,id:Date.now()}]);setShow(false);};
  return <><PageTitle title={t('dash.staff')} subtitle={`${rows.length} colaboradores registrados`} action={<Button onClick={()=>setShow(true)}><Plus className="h-4 w-4"/>{t('dash.addStaff')}</Button>}/><Table headers={[t('dash.name'),t('dash.role'),t('dash.email'),t('dash.phone'),t('dash.status'),t('dash.actions')]}>{rows.map(s=><Row key={s.id}><Cell><span className="font-semibold text-white">{s.name}</span></Cell><Cell>{s.role}</Cell><Cell>{s.email}</Cell><Cell>{s.phone}</Cell><Cell><Badge tone={s.status==='active'?'green':'amber'}>{s.status==='active'?'Activo':'Ausente'}</Badge></Cell><Cell><button onClick={()=>setRows(r=>r.filter(x=>x.id!==s.id))} className="rounded-lg p-2 text-steel-400 hover:bg-white/10"><MoreHorizontal className="h-5 w-5"/></button></Cell></Row>)}</Table>{show&&<Modal title={t('dash.addStaff')} onClose={()=>setShow(false)}><form onSubmit={add} className="space-y-4"><Input label={t('dash.name')} required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><Input label={t('dash.role')} required value={form.role} onChange={e=>setForm({...form,role:e.target.value})}/><Input label={t('dash.email')} type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><Input label={t('dash.phone')} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><div className="flex justify-end"><Button type="submit">{t('dash.save')}</Button></div></form></Modal>}</>;
}

export function AdminSettings() {
  const { t } = useTranslation(); const [saved,setSaved]=useState(false); const [tariff,setTariff]=useState('18.50'); const [email,setEmail]=useState(true);
  return <><PageTitle title={t('dash.settings')} subtitle={t('dash.settingsTitle')}/><div className="max-w-2xl space-y-5"><Card className="p-6"><h2 className="font-display text-lg font-bold">{t('dash.tariffs')}</h2><p className="mt-1 text-sm text-steel-400">Tarifa base por kilómetro recorrido (MXN)</p><div className="mt-5 max-w-xs"><Input label="MXN / km" type="number" step="0.5" value={tariff} onChange={e=>setTariff(e.target.value)}/></div></Card><Card className="flex items-center justify-between p-6"><div><h2 className="font-display text-lg font-bold">{t('dash.notifications')}</h2><p className="mt-1 text-sm text-steel-400">Alertas de viajes, pagos y mantenimiento</p></div><button onClick={()=>setEmail(v=>!v)} className={`relative h-7 w-12 rounded-full transition ${email?'bg-crimson-600':'bg-white/20'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${email?'left-6':'left-1'}`}/></button></Card><Card className="p-6"><h2 className="font-display text-lg font-bold">Seguridad</h2><p className="mt-1 text-sm text-steel-400">Sesiones activas · 2 dispositivos</p><Button variant="outline" size="sm" className="mt-4">Configurar autenticación</Button></Card><div className="flex items-center gap-4"><Button onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),3000)}}><Save className="h-4 w-4"/>{t('dash.save')}</Button>{saved&&<span className="text-sm text-emerald-400">Cambios guardados</span>}</div></div></>;
}

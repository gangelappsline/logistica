// ── Mock data (simulates API responses) ─────────────────────────────────────

export const shipments = [
  {
    id: 'LR-2026-8841',
    origin: 'Manzanillo, Col.',
    destination: 'Ciudad de México',
    weight: '18,400 kg',
    eta: '2026-12-15 · 14:00',
    currentStep: 3, // index into timeline
    timeline: [
      { status: 'received', date: '2026-12-10 08:20', location: 'Terminal LR · Manzanillo', note: 'Contenedor sellado y verificado' },
      { status: 'customs', date: '2026-12-10 15:45', location: 'Aduana de Manzanillo', note: 'Pedimento liberado · sin revisión' },
      { status: 'transit', date: '2026-12-11 06:10', location: 'Autopista Manzanillo–Colima', note: 'Unidad 042 en ruta · 62 km/h' },
      { status: 'transit', date: '2026-12-12 22:30', location: 'Caseta de Toluca', note: 'Avance 78% · sin incidentes' },
      { status: 'outForDelivery', date: '—', location: 'CDMX · Zona Centro', note: 'Programado para mañana 09:00' },
      { status: 'delivered', date: '—', location: 'CDMX', note: 'Pendiente de entrega' },
    ],
  },
  {
    id: 'LR-2026-7730',
    origin: 'Manzanillo, Col.',
    destination: 'Guadalajara, Jal.',
    weight: '9,200 kg',
    eta: '2026-12-14 · 11:00',
    currentStep: 5,
    timeline: [
      { status: 'received', date: '2026-12-08 09:00', location: 'Terminal LR · Manzanillo', note: 'Recepción y pesaje' },
      { status: 'customs', date: '2026-12-08 12:30', location: 'Aduana de Manzanillo', note: 'Liberación exprés' },
      { status: 'transit', date: '2026-12-09 05:40', location: 'Libramiento de Colima', note: 'En ruta' },
      { status: 'transit', date: '2026-12-12 18:15', location: 'Periférico de Guadalajara', note: 'Último tramo' },
      { status: 'outForDelivery', date: '2026-12-13 08:00', location: 'Guadalajara · Zona Industrial', note: 'Unidad en reparto' },
      { status: 'delivered', date: '2026-12-13 10:42', location: 'Guadalajara, Jal.', note: 'Entregado y firmado · POD disponible' },
    ],
  },
  {
    id: 'LR-2026-5521',
    origin: 'Manzanillo, Col.',
    destination: 'Monterrey, N.L.',
    weight: '22,000 kg',
    eta: '2026-12-17 · 16:00',
    currentStep: 2,
    timeline: [
      { status: 'received', date: '2026-12-12 07:15', location: 'Terminal LR · Manzanillo', note: 'Carga refrigerada verificada' },
      { status: 'customs', date: '2026-12-12 13:00', location: 'Aduana de Manzanillo', note: 'Inspección documental' },
      { status: 'transit', date: '2026-12-13 02:20', location: 'Carretera a Saltillo', note: 'Cadena de frío: 3.2°C ✓' },
      { status: 'transit', date: '—', location: 'Saltillo, Coah.', note: 'En curso' },
      { status: 'outForDelivery', date: '—', location: 'Monterrey · Zona Metropolitana', note: 'Programado' },
      { status: 'delivered', date: '—', location: 'Monterrey, N.L.', note: 'Pendiente de entrega' },
    ],
  },
  {
    id: 'LR-2026-4410',
    origin: 'Manzanillo, Col.',
    destination: 'Puebla, Pue.',
    weight: '6,800 kg',
    eta: '2026-12-16 · 10:00',
    currentStep: 4,
    timeline: [
      { status: 'received', date: '2026-12-09 10:00', location: 'Terminal LR · Manzanillo', note: 'Recepción' },
      { status: 'customs', date: '2026-12-09 16:20', location: 'Aduana de Manzanillo', note: 'Liberado' },
      { status: 'transit', date: '2026-12-10 07:00', location: 'Autopista a Morelia', note: 'En ruta' },
      { status: 'transit', date: '2026-12-11 21:00', location: 'Morelia, Mich.', note: 'Parada programada' },
      { status: 'outForDelivery', date: '2026-12-13 09:30', location: 'Puebla · Parque Industrial', note: 'En reparto' },
      { status: 'delivered', date: '—', location: 'Puebla, Pue.', note: 'Pendiente de entrega' },
    ],
  },
];

export const findShipment = (guide) =>
  shipments.find((s) => s.id.toLowerCase() === String(guide || '').trim().toLowerCase());

export const clients = [
  { id: 1, name: 'Grupo Andares', contact: 'Mariana Solís', email: 'compras@andares.mx', phone: '33 3612 8840', credit: 850000, used: 320000, status: 'active' },
  { id: 2, name: 'Importadora del Pacífico', contact: 'Roberto Cárdenas', email: 'logistica@impac.mx', phone: '314 332 1098', credit: 1200000, used: 980000, status: 'active' },
  { id: 3, name: 'Alimentos Fríos del Bajío', contact: 'Lucía Ferrer', email: 'operaciones@afb.mx', phone: '477 710 2231', credit: 600000, used: 120000, status: 'active' },
  { id: 4, name: 'Textiles La Laguna', contact: 'Jorge Mendieta', email: 'j.mendieta@laguna.com', phone: '871 722 4450', credit: 450000, used: 450000, status: 'suspended' },
  { id: 5, name: 'Autopartes del Centro', contact: 'Fernanda Ríos', email: 'fernanda@autocentro.mx', phone: '55 5081 7766', credit: 2000000, used: 540000, status: 'active' },
];

export const fleet = [
  { id: 'U-042', type: 'Tractocamión Kenworth T680', driver: 'Héctor Ramírez', status: 'transit', km: 482310, nextService: '2026-12-28' },
  { id: 'U-017', type: 'Caja seca 53\' · Freightliner', driver: 'María Elena Torres', status: 'transit', km: 391204, nextService: '2027-01-05' },
  { id: 'U-063', type: 'Refrigerado Thermo King', driver: 'Óscar Domínguez', status: 'transit', km: 512880, nextService: '2026-12-20' },
  { id: 'U-088', type: 'Tractocamión Volvo VNL', driver: '—', status: 'maintenance', km: 298450, nextService: '2026-12-15' },
  { id: 'U-091', type: 'Caja seca 53\' · International', driver: 'Ana Paola Vega', status: 'idle', km: 445120, nextService: '2027-01-12' },
  { id: 'U-105', type: 'Tractocamión Kenworth T680', driver: 'Luis Alberto Cruz', status: 'transit', km: 267300, nextService: '2027-01-20' },
];

export const staff = [
  { id: 1, name: 'Héctor Ramírez', role: 'Chofer · Unidad U-042', email: 'h.ramirez@logisticarodriguez.mx', phone: '314 555 0142', status: 'active' },
  { id: 2, name: 'María Elena Torres', role: 'Chofer · Unidad U-017', email: 'm.torres@logisticarodriguez.mx', phone: '314 555 0177', status: 'active' },
  { id: 3, name: 'Valeria Montes', role: 'Coordinadora de Operaciones', email: 'v.montes@logisticarodriguez.mx', phone: '314 555 0101', status: 'active' },
  { id: 4, name: 'Diego Fuentes', role: 'Agente Aduanal', email: 'd.fuentes@logisticarodriguez.mx', phone: '314 555 0120', status: 'active' },
  { id: 5, name: 'Óscar Domínguez', role: 'Chofer · Unidad U-063', email: 'o.dominguez@logisticarodriguez.mx', phone: '314 555 0190', status: 'vacation' },
  { id: 6, name: 'Carmen Ibarra', role: 'Gerente de Crédito y Cobro', email: 'c.ibarra@logisticarodriguez.mx', phone: '314 555 0115', status: 'active' },
];

export const invoices = [
  { id: 'F-2026-1042', concept: 'Flete Manzanillo → CDMX · 12 viajes', total: 486500, due: '2026-12-20', status: 'pending' },
  { id: 'F-2026-1038', concept: 'Almacenaje CEDI Manzanillo · Nov', total: 96500, due: '2026-12-15', status: 'overdue' },
  { id: 'F-2026-1029', concept: 'Flete Manzanillo → Guadalajara · 8 viajes', total: 214000, due: '2026-12-05', status: 'paid' },
  { id: 'F-2026-1021', concept: 'Despacho aduanal · 14 pedimentos', total: 178200, due: '2026-11-28', status: 'paid' },
];

export const clientProfile = {
  company: 'Importadora del Pacífico S.A. de C.V.',
  rfc: 'IPA920415K72',
  address: 'Blvd. Miguel de la Madrid s/n, Col. Salagua, Manzanillo, Colima',
  contact: 'Roberto Cárdenas',
  email: 'logistica@impac.mx',
  phone: '314 332 1098',
  creditLimit: 1200000,
  creditUsed: 980000,
};

export const chartData = [12, 18, 15, 22, 19, 26, 24, 31, 28, 35, 33, 38];
export const chartLabels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

// ── Logistics reference data: cities, quote engine & map routes ─────────────
// Distances are road estimates from Manzanillo (km). Coordinates are
// approximate (lat/lng) used for the haversine fallback and map placement.

export const CITIES = [
  { name: 'Manzanillo', state: 'Colima', lat: 19.05, lng: -104.32, kmFromManzanillo: 0, hub: true },
  { name: 'Colima', state: 'Colima', lat: 19.24, lng: -103.73, kmFromManzanillo: 70 },
  { name: 'Tecomán', state: 'Colima', lat: 18.91, lng: -103.88, kmFromManzanillo: 55 },
  { name: 'Guadalajara', state: 'Jalisco', lat: 20.66, lng: -103.35, kmFromManzanillo: 290 },
  { name: 'Zapopan', state: 'Jalisco', lat: 20.72, lng: -103.39, kmFromManzanillo: 295 },
  { name: 'Tlaquepaque', state: 'Jalisco', lat: 20.64, lng: -103.31, kmFromManzanillo: 292 },
  { name: 'Puerto Vallarta', state: 'Jalisco', lat: 20.61, lng: -105.25, kmFromManzanillo: 330 },
  { name: 'Ciudad de México', state: 'CDMX', lat: 19.43, lng: -99.13, kmFromManzanillo: 780 },
  { name: 'Ecatepec', state: 'Estado de México', lat: 19.60, lng: -99.05, kmFromManzanillo: 795 },
  { name: 'Toluca', state: 'Estado de México', lat: 19.29, lng: -99.65, kmFromManzanillo: 720 },
  { name: 'Puebla', state: 'Puebla', lat: 19.04, lng: -98.20, kmFromManzanillo: 880 },
  { name: 'Monterrey', state: 'Nuevo León', lat: 25.69, lng: -100.31, kmFromManzanillo: 1150 },
  { name: 'Guadalupe', state: 'Nuevo León', lat: 25.81, lng: -100.24, kmFromManzanillo: 1140 },
  { name: 'Saltillo', state: 'Coahuila', lat: 25.42, lng: -100.99, kmFromManzanillo: 1050 },
  { name: 'Torreón', state: 'Coahuila', lat: 25.54, lng: -103.45, kmFromManzanillo: 980 },
  { name: 'Tijuana', state: 'Baja California', lat: 32.51, lng: -117.03, kmFromManzanillo: 1750 },
  { name: 'Mexicali', state: 'Baja California', lat: 32.63, lng: -115.24, kmFromManzanillo: 1650 },
  { name: 'Hermosillo', state: 'Sonora', lat: 29.07, lng: -110.96, kmFromManzanillo: 1450 },
  { name: 'Chihuahua', state: 'Chihuahua', lat: 28.63, lng: -106.07, kmFromManzanillo: 1350 },
  { name: 'Durango', state: 'Durango', lat: 24.02, lng: -104.65, kmFromManzanillo: 900 },
  { name: 'Mazatlán', state: 'Sinaloa', lat: 23.25, lng: -106.42, kmFromManzanillo: 750 },
  { name: 'Culiacán', state: 'Sinaloa', lat: 24.81, lng: -107.39, kmFromManzanillo: 950 },
  { name: 'Los Mochis', state: 'Sinaloa', lat: 25.79, lng: -108.99, kmFromManzanillo: 1100 },
  { name: 'La Paz', state: 'Baja California Sur', lat: 24.14, lng: -110.32, kmFromManzanillo: 1250 },
  { name: 'Morelia', state: 'Michoacán', lat: 19.70, lng: -101.19, kmFromManzanillo: 520 },
  { name: 'Uruapan', state: 'Michoacán', lat: 19.41, lng: -102.06, kmFromManzanillo: 380 },
  { name: 'Querétaro', state: 'Querétaro', lat: 20.59, lng: -100.39, kmFromManzanillo: 640 },
  { name: 'León', state: 'Guanajuato', lat: 21.12, lng: -101.68, kmFromManzanillo: 560 },
  { name: 'Celaya', state: 'Guanajuato', lat: 20.52, lng: -100.81, kmFromManzanillo: 620 },
  { name: 'Irapuato', state: 'Guanajuato', lat: 20.67, lng: -101.34, kmFromManzanillo: 590 },
  { name: 'Aguascalientes', state: 'Aguascalientes', lat: 21.88, lng: -102.29, kmFromManzanillo: 620 },
  { name: 'San Luis Potosí', state: 'San Luis Potosí', lat: 22.15, lng: -100.97, kmFromManzanillo: 780 },
  { name: 'Zacatecas', state: 'Zacatecas', lat: 22.77, lng: -102.58, kmFromManzanillo: 800 },
  { name: 'Tampico', state: 'Tamaulipas', lat: 22.22, lng: -97.85, kmFromManzanillo: 1100 },
  { name: 'Reynosa', state: 'Tamaulipas', lat: 26.09, lng: -98.28, kmFromManzanillo: 1250 },
  { name: 'Veracruz', state: 'Veracruz', lat: 19.17, lng: -96.13, kmFromManzanillo: 1050 },
  { name: 'Xalapa', state: 'Veracruz', lat: 19.54, lng: -96.93, kmFromManzanillo: 980 },
  { name: 'Oaxaca', state: 'Oaxaca', lat: 17.07, lng: -96.72, kmFromManzanillo: 1150 },
  { name: 'Tuxtla Gutiérrez', state: 'Chiapas', lat: 16.75, lng: -93.13, kmFromManzanillo: 1450 },
  { name: 'Mérida', state: 'Yucatán', lat: 20.97, lng: -89.62, kmFromManzanillo: 1750 },
  { name: 'Cancún', state: 'Quintana Roo', lat: 21.16, lng: -86.84, kmFromManzanillo: 1950 },
  { name: 'Villahermosa', state: 'Tabasco', lat: 17.99, lng: -92.93, kmFromManzanillo: 1550 },
  { name: 'Acapulco', state: 'Guerrero', lat: 16.86, lng: -99.88, kmFromManzanillo: 950 },
  { name: 'Cuernavaca', state: 'Morelos', lat: 18.92, lng: -99.23, kmFromManzanillo: 820 },
  { name: 'Pachuca', state: 'Hidalgo', lat: 20.12, lng: -98.74, kmFromManzanillo: 850 },
  { name: 'Tlaxcala', state: 'Tlaxcala', lat: 19.31, lng: -98.24, kmFromManzanillo: 890 },
  { name: 'Tepic', state: 'Nayarit', lat: 21.51, lng: -104.86, kmFromManzanillo: 420 },
  { name: 'Ciudad Obregón', state: 'Sonora', lat: 27.48, lng: -109.93, kmFromManzanillo: 1300 },
  { name: 'Nogales', state: 'Sonora', lat: 31.31, lng: -110.93, kmFromManzanillo: 1600 },
  { name: 'Ciudad Juárez', state: 'Chihuahua', lat: 31.69, lng: -106.42, kmFromManzanillo: 1550 },
  { name: 'Coatzacoalcos', state: 'Veracruz', lat: 18.15, lng: -94.42, kmFromManzanillo: 1350 },
  { name: 'Tapachula', state: 'Chiapas', lat: 14.91, lng: -92.26, kmFromManzanillo: 1650 },
];

export const cityLabel = (c) => `${c.name}, ${c.state}`;

export function normalize(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchCities(query, excludeId = null, limit = 8) {
  const q = normalize(query);
  const pool = CITIES.filter((c) => c.name !== excludeId);
  if (!q) return pool.slice(0, limit);
  const scored = pool
    .map((c) => {
      const name = normalize(c.name);
      const state = normalize(c.state);
      let score = -1;
      if (name === q) score = 0;
      else if (name.startsWith(q)) score = 1;
      else if (name.includes(q)) score = 2;
      else if (state.startsWith(q)) score = 3;
      else if (state.includes(q)) score = 4;
      else if (`${name} ${state}`.includes(q)) score = 5;
      return { c, score };
    })
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score || a.c.name.localeCompare(b.c.name));
  return scored.slice(0, limit).map((x) => x.c);
}

function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Road distance estimate between two cities (km). */
export function routeDistanceKm(origin, destination) {
  if (!origin || !destination || origin.name === destination.name) return 0;
  // Prefer the Manzanillo-hub road table when one endpoint is the hub.
  if (origin.name === 'Manzanillo') return destination.kmFromManzanillo;
  if (destination.name === 'Manzanillo') return origin.kmFromManzanillo;
  // Otherwise: hub-routed estimate (our network runs via Manzanillo) blended
  // with straight-line distance so cross-country routes stay realistic.
  const viaHub = origin.kmFromManzanillo + destination.kmFromManzanillo;
  const direct = haversineKm(origin, destination) * 1.28; // road factor
  return Math.round(Math.min(viaHub, Math.max(direct, viaHub * 0.55)));
}

export const CARGO_TYPES = [
  { id: 'general', multiplier: 1 },
  { id: 'refrigerated', multiplier: 1.35 },
  { id: 'fragile', multiplier: 1.2 },
  { id: 'oversized', multiplier: 1.6 },
  { id: 'hazardous', multiplier: 1.8 },
];

export const SERVICE_MODES = [
  { id: 'ftl', multiplier: 1 },
  { id: 'ltl', multiplier: 0.55 },
];

/**
 * Estimate a quote. All figures are indicative (MXN, before VAT).
 * Returns null when inputs are incomplete.
 */
export function estimateQuote({ origin, destination, weightKg, lengthCm, widthCm, heightCm, cargoType = 'general', serviceMode = 'ftl', insurance = false, packages = 1 }) {
  if (!origin || !destination || origin.name === destination.name) return null;
  const weight = Number(weightKg);
  if (!Number.isFinite(weight) || weight <= 0) return null;

  const distanceKm = routeDistanceKm(origin, destination);
  const l = Number(lengthCm) || 0;
  const w = Number(widthCm) || 0;
  const h = Number(heightCm) || 0;
  const volumetricKg = l > 0 && w > 0 && h > 0 ? (l * w * h) / 5000 : 0;
  const chargeableKg = Math.max(weight, volumetricKg);

  const cargo = CARGO_TYPES.find((c) => c.id === cargoType) || CARGO_TYPES[0];
  const mode = SERVICE_MODES.find((m) => m.id === serviceMode) || SERVICE_MODES[0];

  const BASE_FARE = 2800; // MXN — pickup, handling & admin
  const RATE_PER_KM = 18.5; // MXN per road km (FTL baseline)
  const RATE_PER_KG_KM = 0.012; // MXN per chargeable kg per km
  const MINIMUM = 3500;

  const distanceCost = distanceKm * RATE_PER_KM;
  const weightCost = chargeableKg * distanceKm * RATE_PER_KG_KM;
  const subtotal = (BASE_FARE + distanceCost + weightCost) * cargo.multiplier * mode.multiplier;
  const insuranceCost = insurance ? subtotal * 0.02 : 0;
  const total = Math.max(MINIMUM * mode.multiplier, subtotal + insuranceCost);
  const transitDays = Math.max(1, Math.round(distanceKm / 650) + (distanceKm > 900 ? 1 : 0));

  return {
    distanceKm,
    weightKg: weight,
    volumetricKg: Math.round(volumetricKg * 10) / 10,
    chargeableKg: Math.round(chargeableKg * 10) / 10,
    packages: Math.max(1, Number(packages) || 1),
    baseFare: Math.round(BASE_FARE * cargo.multiplier * mode.multiplier),
    distanceCost: Math.round(distanceCost * cargo.multiplier * mode.multiplier),
    weightCost: Math.round(weightCost * cargo.multiplier * mode.multiplier),
    insuranceCost: Math.round(insuranceCost),
    total: Math.round(total),
    transitDays,
    cargoType: cargo.id,
    serviceMode: mode.id,
  };
}

// ── Real map routes (OpenStreetMap / Leaflet, lat/lng waypoints) ───────────
// Each route lists geographic waypoints from origin to destination. The truck
// marker is positioned by interpolating along these points by trip progress.

export const MAP_ROUTES = {
  'LR-2026-8841': {
    points: [
      { lat: 19.05, lng: -104.32, label: 'Manzanillo' },
      { lat: 19.24, lng: -103.73, label: 'Colima' },
      { lat: 20.66, lng: -103.35, label: 'Guadalajara' },
      { lat: 19.29, lng: -99.65, label: 'Toluca' },
      { lat: 19.43, lng: -99.13, label: 'CDMX' },
    ],
  },
  'LR-2026-7730': {
    points: [
      { lat: 19.05, lng: -104.32, label: 'Manzanillo' },
      { lat: 19.24, lng: -103.73, label: 'Colima' },
      { lat: 20.66, lng: -103.35, label: 'Guadalajara' },
    ],
  },
  'LR-2026-5521': {
    points: [
      { lat: 19.05, lng: -104.32, label: 'Manzanillo' },
      { lat: 20.66, lng: -103.35, label: 'Guadalajara' },
      { lat: 25.42, lng: -100.99, label: 'Saltillo' },
      { lat: 25.69, lng: -100.31, label: 'Monterrey' },
    ],
  },
  'LR-2026-4410': {
    points: [
      { lat: 19.05, lng: -104.32, label: 'Manzanillo' },
      { lat: 19.70, lng: -101.19, label: 'Morelia' },
      { lat: 19.04, lng: -98.20, label: 'Puebla' },
      { lat: 19.00, lng: -98.15, label: 'Puebla · Parque Industrial' },
    ],
  },
};

/** Interpolate a lat/lng position along a polyline at t \u2208 [0,1]. */
export function pointAlongLatLng(points, t) {
  if (!points?.length) return { lat: 0, lng: 0 };
  if (points.length === 1) return points[0];
  const segs = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const len = Math.hypot(points[i + 1].lat - points[i].lat, points[i + 1].lng - points[i].lng);
    segs.push(len);
    total += len;
  }
  let target = Math.min(Math.max(t, 0), 1) * total;
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) {
      const f = segs[i] === 0 ? 0 : target / segs[i];
      return {
        lat: points[i].lat + (points[i + 1].lat - points[i].lat) * f,
        lng: points[i].lng + (points[i + 1].lng - points[i].lng) * f,
      };
    }
    target -= segs[i];
  }
  return points[points.length - 1];
}

export const latLngsOf = (points) => points.map((p) => [p.lat, p.lng]);

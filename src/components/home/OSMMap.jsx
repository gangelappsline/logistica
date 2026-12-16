import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_ROUTES, latLngsOf, pointAlongLatLng } from '../../data/logistics';

/**
 * Real OpenStreetMap (Leaflet) with the shipment route, origin/destination
 * markers and a live truck position interpolated by trip progress.
 * Tiles: © OpenStreetMap contributors (tile.openstreetmap.org).
 * Props: shipmentId, progress (0..1), className
 */
export default function OSMMap({ shipmentId, progress = 0, className = '' }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  const route = MAP_ROUTES[shipmentId] || MAP_ROUTES['LR-2026-8841'];
  const points = route.points;
  const latLngs = latLngsOf(points);
  const truckPos = pointAlongLatLng(points, progress);
  const origin = points[0];
  const destination = points[points.length - 1];

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      attributionControl: true,
      zoomControl: true,
    });
    mapRef.current = map;

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);

    // Enable scroll zoom only when the map is focused/clicked (page scroll friendly)
    const enableZoom = () => map.scrollWheelZoom.enable();
    const disableZoom = () => map.scrollWheelZoom.disable();
    map.on('focus', enableZoom);
    map.on('blur', disableZoom);
    containerRef.current.addEventListener('click', enableZoom);

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  // Redraw route + markers when shipment/progress changes
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return undefined;

    layer.clearLayers();

    // Full route (dashed, muted)
    L.polyline(latLngs, { color: '#5c5c68', weight: 4, dashArray: '2 10', lineCap: 'round' }).addTo(layer);

    // Completed portion up to the truck
    const done = [];
    const segs = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const len = Math.hypot(points[i + 1].lat - points[i].lat, points[i + 1].lng - points[i].lng);
      segs.push(len);
      total += len;
    }
    let target = progress * total;
    done.push(latLngs[0]);
    for (let i = 0; i < segs.length; i++) {
      if (target >= segs[i]) {
        done.push(latLngs[i + 1]);
        target -= segs[i];
      } else {
        done.push([truckPos.lat, truckPos.lng]);
        break;
      }
    }
    if (done.length > 1) {
      L.polyline(done, { color: '#c1121f', weight: 5, lineCap: 'round' }).addTo(layer);
    }

    const pinIcon = (label, kind) =>
      L.divIcon({
        className: 'lr-pin',
        html: `<div class="lr-pin-inner lr-pin-${kind}"><span>${label}</span></div>`,
        iconSize: null,
        iconAnchor: [0, 0],
      });

    // Origin
    L.marker([origin.lat, origin.lng], { icon: pinIcon(origin.label, 'origin') })
      .addTo(layer)
      .bindTooltip(origin.label, { permanent: true, direction: 'top', offset: [0, -10], className: 'lr-tooltip' });

    // Intermediate nodes
    points.slice(1, -1).forEach((p) => {
      L.circleMarker([p.lat, p.lng], { radius: 6, color: '#ffffff', weight: 2, fillColor: '#141414', fillOpacity: 1 })
        .addTo(layer)
        .bindTooltip(p.label, { direction: 'top', offset: [0, -8], className: 'lr-tooltip' });
    });

    // Destination
    L.marker([destination.lat, destination.lng], { icon: pinIcon(destination.label, 'dest') })
      .addTo(layer)
      .bindTooltip(destination.label, { permanent: true, direction: 'top', offset: [0, -10], className: 'lr-tooltip' });

    // Truck (live position)
    const truckIcon = L.divIcon({
      className: 'lr-truck',
      html: '<div class="lr-truck-pulse"></div><div class="lr-truck-dot">LR</div>',
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });
    L.marker([truckPos.lat, truckPos.lng], { icon: truckIcon, interactive: false }).addTo(layer);

    // Fit route in view
    const bounds = L.latLngBounds(latLngs);
    map.fitBounds(bounds, { padding: [36, 36] });

    // Leaflet needs a resize after layout settles (e.g. inside animated cards)
    const t = setTimeout(() => map.invalidateSize(), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shipmentId, progress]);

  return (
    <div className={`lr-osm-wrap ${className}`}>
      <div ref={containerRef} className="lr-osm-map" aria-label="Mapa OpenStreetMap del traslado" />
      <style>{`
        .lr-osm-wrap { position: relative; width: 100%; height: 100%; min-height: 320px; background: #0a0a0a; }
        .lr-osm-map { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .lr-osm-map .leaflet-control-attribution { background: rgba(10,10,10,.75); color: #a3a3ae; font-size: 10px; }
        .lr-osm-map .leaflet-control-attribution a { color: #c9c9d1; }
        .lr-osm-map .leaflet-bar a { background: #141414; color: #fff; border-color: rgba(255,255,255,.15); }
        .lr-osm-map .leaflet-bar a:hover { background: #c1121f; }
        .lr-tooltip { background: rgba(10,10,10,.9) !important; color: #fff !important; border: 1px solid rgba(255,255,255,.2) !important; border-radius: 8px !important; font-size: 11px !important; font-weight: 600 !important; box-shadow: none !important; }
        .lr-tooltip:before { display: none; }
        .lr-pin { background: transparent; border: none; }
        .lr-pin-inner { transform: translate(-50%, -100%); white-space: nowrap; }
        .lr-pin-inner span { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; color: #fff; box-shadow: 0 4px 14px rgba(0,0,0,.45); }
        .lr-pin-origin span { background: #c1121f; }
        .lr-pin-dest span { background: #141414; border: 1px solid rgba(255,255,255,.35); }
        .lr-truck { background: transparent; border: none; }
        .lr-truck-dot { position: absolute; inset: 6px; display: flex; align-items: center; justify-content: center; border-radius: 999px; background: #c1121f; color: #fff; font-size: 10px; font-weight: 800; border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(193,18,31,.5), 0 6px 18px rgba(0,0,0,.5); }
        .lr-truck-pulse { position: absolute; inset: 0; border-radius: 999px; background: rgba(229,56,59,.35); animation: lr-pulse 2.2s ease-out infinite; }
        @keyframes lr-pulse { 0% { transform: scale(.55); opacity: .9; } 100% { transform: scale(1.25); opacity: 0; } }
      `}</style>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

export default function MapEmbed({ lat, lng, mapsUrl, lang, dark }: {
  lat: number;
  lng: number;
  mapsUrl: string;
  lang: string;
  dark?: boolean;
}) {
  // Leaflet + CARTO tiles — kart/balon YOX, yalnız xəritə + bizim pinimiz
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let map: import('leaflet').Map | null = null;
    (async () => {
      const L = await import('leaflet');
      if (cancelled || !elRef.current) return;
      map = L.map(elRef.current, {
        center: [lat, lng],
        zoom: 16,
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: true
      });
      L.tileLayer(
        dark
          ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
          : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 19,
          attribution: 'Esri, Maxar, Earthstar Geographics, and the GIS User Community | &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OSM</a>'
        }
      ).addTo(map);
      // etiket qatı — şəffaf yazılar (hər iki tonda)
      L.tileLayer(
        dark
          ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'
          : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 }
      ).addTo(map);
      const pin = L.divIcon({ className: 'map-pin-guest', html: '<span class="map-pin-dot"></span>', iconSize: [18, 18], iconAnchor: [9, 9] });
      L.marker([lat, lng], { icon: pin, keyboard: false, interactive: false }).addTo(map);
      setTimeout(() => map?.invalidateSize(), 200);
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [lat, lng, dark]);

  return (
    <div className="map-embed">
      <div ref={elRef} className={dark ? "map-embed-canvas dark" : "map-embed-canvas"} />
      <a
        className="map-embed-link"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'az' ? 'Google Maps-də aç' : 'Open in Google Maps'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" width="11" height="11">
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </a>
    </div>
  );
}

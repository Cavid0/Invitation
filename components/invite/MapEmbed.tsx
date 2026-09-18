'use client';

export default function MapEmbed({ lat, lng, mapsUrl, lang }: { lat: number; lng: number; mapsUrl: string; lang: string }) {
  // OSM minimal embed — yalnız təmiz xəritə + pin (Google embed-in dağınıq kartları yoxdur)
  const dLat = 0.0045;
  const dLng = 0.009;
  const embedSrc =
    `https://www.openstreetmap.org/export/embed.html?bbox=` +
    `${(lng - dLng).toFixed(6)},${(lat - dLat).toFixed(6)},${(lng + dLng).toFixed(6)},${(lat + dLat).toFixed(6)}` +
    `&layer=mapnik&marker=${lat.toFixed(6)},${lng.toFixed(6)}`;
  return (
    <div className="map-embed">
      <iframe
        src={embedSrc}
        title={lang === 'az' ? 'Məkan xəritəsi' : 'Venue map'}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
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

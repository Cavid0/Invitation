'use client';

export default function MapEmbed({ lat, lng, mapsUrl, lang }: { lat: number; lng: number; mapsUrl: string; lang: string }) {
  const embedSrc = `https://maps.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}&z=15&hl=${lang === 'az' ? 'az' : 'en'}&output=embed`;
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

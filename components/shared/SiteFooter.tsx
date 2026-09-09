import { tr } from '@/lib/i18n';

export default function SiteFooter({ lang }: { lang: 'az' | 'en' }) {
  const t = tr(lang);
  const links = [
    { href: 'https://github.com/Cavid0', label: 'GitHub', svg: <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" /> },
    { href: 'mailto:cavidwukurov917@gmail.com', label: 'Email', svg: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></> },
    { href: 'https://www.linkedin.com/in/cavid-shukurov-2129152b2', label: 'LinkedIn', svg: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10.5v6M8 7.5v.01M12 16.5v-4a2.5 2.5 0 0 1 5 0v4" /></> }
  ];
  return (
    <footer className="site-footer">
      <p className="site-credit">{t.siteCredit}</p>
      <p className="site-contact">
        <span>{t.siteContact}</span>
        {links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">{l.svg}</svg>
          </a>
        ))}
      </p>
    </footer>
  );
}

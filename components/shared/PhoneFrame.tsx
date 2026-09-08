import './phone.css';

import type { ReactNode } from 'react';

export default function PhoneFrame({
  children,
  label,
  className = ''
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-screen">
        <span className="phone-notch" aria-hidden="true" />
        {children}
        <span className="phone-home" aria-hidden="true" />
      </div>
      {label && <figcaption className="phone-label">{label}</figcaption>}
    </figure>
  );
}

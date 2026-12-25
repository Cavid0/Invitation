import type { ReactNode } from 'react';
import './phone.css';

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone">
      <div className="phone-body">
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  );
}

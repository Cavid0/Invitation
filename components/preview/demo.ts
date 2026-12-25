import { useEffect, useState } from 'react';
import { DEFAULT_MUSIC } from '@/lib/config';
import type { WeddingData } from '@/lib/config';

const DEMO = {
  groom: 'Elnur',
  bride: 'Nuray',
  dateISO: '2027-05-15',
  time: '18:00',
  venueName: 'Everest Hall',
  lat: 40.409264,
  lng: 49.867092,
  placeQuery: 'Bakı',
  musicUrl: DEFAULT_MUSIC
};

export function useDemoData(live: Partial<WeddingData> = {}) {
  const [dateISO, setDateISO] = useState(DEMO.dateISO);

  useEffect(() => {
    setDateISO(`${new Date().getFullYear() + 1}-05-15`);
  }, []);

  const filled = Object.fromEntries(Object.entries(live).filter(([, v]) => v !== '' && v !== undefined));
  return { ...DEMO, dateISO, ...filled } as typeof DEMO & Partial<WeddingData>;
}

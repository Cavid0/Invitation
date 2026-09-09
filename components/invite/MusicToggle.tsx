'use client';

import { useEffect, useRef } from 'react';
import type { Lang } from '@/lib/config';
import { DEFAULT_MUSIC, musicPlaybackSrc } from '@/lib/config';
import { tr } from '@/lib/i18n';

export default function MusicToggle({ musicUrl, lang, musicStart = 0 }: { musicUrl: string; lang: Lang; musicStart?: number }) {
  const t = tr(lang);
  const btnRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stateRef = useRef({ unlocked: false, want: false });

  useEffect(() => {
    const audio = new Audio(musicPlaybackSrc(musicUrl || DEFAULT_MUSIC));
    const startAt = musicStart > 0 ? musicStart : 0;
    const seekToStart = () => {
      if (startAt > 0 && audio.currentTime < startAt - 1) {
        try { audio.currentTime = startAt; } catch { /* metadata hazır deyil */ }
      }
    };
    audio.loop = true;
    // xarici linklərdə trafikə qənaət: yalnız metadata oxunur
    audio.preload = musicUrl && !musicUrl.startsWith('/') && !musicUrl.startsWith('blob:') ? 'metadata' : 'auto';
    audio.volume = 0;
    // yüklənməyən səs → ölü buton əvəzinə butonu tam gizlət
    audio.onerror = () => {
      const btn = btnRef.current;
      if (btn) btn.style.display = 'none';
    };
    // başlanğıc nöqtəsi + loop-un oradan davamı
    audio.addEventListener('canplay', seekToStart);
    audio.addEventListener('loadedmetadata', seekToStart);
    audio.addEventListener('timeupdate', () => {
      // loop=true başa çatanda 0-a qayıdır → təyin olunmuş nöqtəyə qaytar
      if (startAt > 0 && !audio.paused && audio.duration && audio.currentTime < startAt - 1 && audio.currentTime < 1.5) {
        try { audio.currentTime = startAt; } catch { /* */ }
      }
    });
    audioRef.current = audio;
    (audio as HTMLAudioElement & { __seekToStart?: () => void }).__seekToStart = seekToStart;
    return () => {
      audio.pause();
      audio.onerror = null;
      audioRef.current = null;
    };
  }, [musicUrl, musicStart]);

  const setClasses = (playing: boolean) => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.classList.toggle('playing', playing);
    btn.classList.toggle('paused', !playing);
    btn.setAttribute('aria-label', playing ? t.musicOn : t.musicOff);
  };

  const fadeIn = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const seek = (audio as HTMLAudioElement & { __seekToStart?: () => void }).__seekToStart;
    if (musicStart > 0 && seek) seek();
    audio
      .play()
      .then(() => {
        const iv = setInterval(() => {
          if (audio.volume < 0.8) audio.volume = Math.min(0.8, audio.volume + 0.1);
          else clearInterval(iv);
        }, 120);
        setClasses(true);
      })
      .catch(() => setClasses(false));
  };

  useEffect(() => {
    const id = setTimeout(() => {
      stateRef.current.want = true;
      if (stateRef.current.unlocked) fadeIn();
    }, 600);
    return () => clearTimeout(id);
  }, []);

  const unlock = () => {
    if (stateRef.current.unlocked) return;
    stateRef.current.unlocked = true;
    if (stateRef.current.want) fadeIn();
  };

  useEffect(() => {
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      stateRef.current.want = true;
      fadeIn();
    } else {
      audio.pause();
      setClasses(false);
    }
  };

  return (
    <button ref={btnRef} id="musicBtn" className="paused" type="button" onClick={toggle} aria-label={t.musicOff}>
      <svg viewBox="0 0 24 24" className="wave">
        <rect x="4" y="9" width="2.6" height="6" rx="1.3" fill="var(--gold)" />
        <rect x="9" y="6" width="2.6" height="12" rx="1.3" fill="var(--gold)" />
        <rect x="14" y="8" width="2.6" height="8" rx="1.3" fill="var(--gold)" />
        <rect x="19" y="10" width="2.6" height="4" rx="1.3" fill="var(--gold)" />
      </svg>
    </button>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import type { Lang } from '@/lib/config';
import { DEFAULT_MUSIC, musicFromStorageValue, musicPlaybackSrc } from '@/lib/config';
import { tr } from '@/lib/i18n';

export default function MusicToggle({ musicUrl, lang, musicStart = 0 }: { musicUrl: string; lang: Lang; musicStart?: number }) {
  const t = tr(lang);
  const btnRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stateRef = useRef({ unlocked: false, want: false, wasPlaying: false });

  useEffect(() => {
    const audio = new Audio(musicPlaybackSrc(musicFromStorageValue(musicUrl || DEFAULT_MUSIC)));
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
      fadeIn(); // birbaşa avtoplay cəhdi — bloklanarsa ilk toxunuş (unlock) başladır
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

  // arxa plana keçəndə mahnı dayanır; geri qayıdanda davam edir
  useEffect(() => {
    const onVis = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          stateRef.current.wasPlaying = true;
          audio.pause();
          setClasses(false);
        }
      } else if (stateRef.current.wasPlaying) {
        stateRef.current.wasPlaying = false;
        stateRef.current.want = true;
        fadeIn();
      }
    };
    const onHide = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        stateRef.current.wasPlaying = true;
        audio.pause();
        setClasses(false);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onHide);
    };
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
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.6v4.8h2.9l4.3 3.7c.5.45 1.3.06 1.3-.58V6.48c0-.64-.8-1.03-1.3-.58L6.9 9.6H4z" fill="currentColor" />
        <path className="arc" d="M15.5 9.4a4 4 0 0 1 0 5.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path className="arc a2" d="M17.9 7.1a7.5 7.5 0 0 1 0 9.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line className="slash" x1="15.2" y1="8.7" x2="20.6" y2="15.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

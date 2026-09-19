'use client';

import { useEffect, useRef } from 'react';
import type { Lang } from '@/lib/config';
import { DEFAULT_MUSIC, musicFromStorageValue, musicPlaybackSrc } from '@/lib/config';
import { tr } from '@/lib/i18n';

type Engine = {
  play: () => void;
  pause: (bySystem?: boolean) => void;
  playing: () => boolean;
  started: () => boolean;
  userPaused: () => boolean;
  destroy: () => void;
};

export default function MusicToggle({ musicUrl, lang, musicStart = 0 }: { musicUrl: string; lang: Lang; musicStart?: number }) {
  const t = tr(lang);
  const btnRef = useRef<HTMLButtonElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const stateRef = useRef({ want: false });

  const setClasses = (playing: boolean) => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.classList.toggle('playing', playing);
    btn.classList.toggle('paused', !playing);
    btn.setAttribute('aria-label', playing ? t.musicOn : t.musicOff);
  };

  // Mühərrik: Web Audio (kilit ekranı kartı YOX) — CORS/dekod xətasında HTMLAudio fallback
  useEffect(() => {
    let cancelled = false;
    const src = musicPlaybackSrc(musicFromStorageValue(musicUrl || DEFAULT_MUSIC));
    const startAt = musicStart > 0 ? musicStart : 0;
    const hideBtn = () => {
      const btn = btnRef.current;
      if (btn) btn.style.display = 'none';
    };

    let ctx: AudioContext | null = null;
    let gain: GainNode | null = null;
    let node: AudioBufferSourceNode | null = null;
    let buffer: AudioBuffer | null = null;
    let waStarted = false;
    let waUserPaused = false;
    let ha: HTMLAudioElement | null = null;
    let haStarted = false;
    let haUserPaused = false;
    let fadeIv: ReturnType<typeof setInterval> | null = null;

    // node YALNIZ running kontekstdə start edilir — iOS-də suspended-də start
    // edilmiş node resume-dan sonra səssiz qalır (məlum qirk)
    const startNode = () => {
      if (waStarted || !ctx || !gain || !buffer) return;
      node = ctx.createBufferSource();
      node.buffer = buffer;
      node.loop = true;
      if (startAt > 0) {
        node.loopStart = startAt;
        node.loopEnd = buffer.duration;
      }
      node.connect(gain);
      node.start(0, startAt > 0 && startAt < buffer.duration ? startAt : 0);
      waStarted = true;
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
      gain.gain.linearRampToValueAtTime(0.8, now + 1.2);
    };

    const waPlay = () => {
      if (!ctx || !gain) return;
      waUserPaused = false;
      if (ctx.state === 'running') {
        if (!buffer) return;
        startNode();
        setClasses(true);
        return;
      }
      // suspended — iOS unlock: resume MÜTLƏQ jest daxilində çağrılır (touchend/pointerdown).
      // Buffer hələ yüklənməyibsə belə ctx AÇILIR; buffer gələndə səs dərhal başlayır.
      ctx
        .resume()
        .then(() => {
          if (cancelled || !ctx || ctx.state !== 'running') return;
          if (buffer && !waStarted) startNode();
          if (buffer && waStarted) setClasses(true);
        })
        .catch(() => { if (!cancelled) setClasses(false); });
    };

    const waPause = (bySystem?: boolean) => {
      if (!ctx) return;
      waUserPaused = !bySystem;
      ctx
        .suspend()
        .then(() => { if (!cancelled) setClasses(false); })
        .catch(() => {});
    };

    const haSeek = () => {
      if (ha && startAt > 0 && ha.currentTime < startAt - 1) {
        try { ha.currentTime = startAt; } catch { /* metadata hazır deyil */ }
      }
    };
    const haPlay = () => {
      if (!ha) return;
      haUserPaused = false;
      haSeek();
      ha
        .play()
        .then(() => {
          if (cancelled) return;
          haStarted = true;
          if (fadeIv) clearInterval(fadeIv);
          fadeIv = setInterval(() => {
            if (!ha || ha.volume >= 0.8) { if (fadeIv) { clearInterval(fadeIv); fadeIv = null; } return; }
            ha.volume = Math.min(0.8, ha.volume + 0.1);
          }, 120);
          setClasses(true);
        })
        .catch(() => { if (!cancelled) setClasses(false); });
    };
    const haPause = (bySystem?: boolean) => {
      if (!ha) return;
      haUserPaused = !bySystem;
      ha.pause();
      if (fadeIv) { clearInterval(fadeIv); fadeIv = null; }
      setClasses(false);
    };

    const engine: Engine = {
      play: () => (ctx ? waPlay() : haPlay()),
      pause: (bySystem?: boolean) => (ctx ? waPause(bySystem) : haPause(bySystem)),
      playing: () => (ctx ? ctx.state === 'running' && !waUserPaused : !!ha && !ha.paused && !ha.ended),
      started: () => (ctx ? waStarted : haStarted),
      userPaused: () => (ctx ? waUserPaused : haUserPaused),
      destroy: () => {
        if (node) {
          try { node.stop(); } catch { /* */ }
          try { node.disconnect(); } catch { /* */ }
          node = null;
        }
        if (ctx) {
          try { ctx.close(); } catch { /* */ }
          ctx = null;
        }
        if (ha) { ha.pause(); ha.onerror = null; ha = null; }
        if (fadeIv) { clearInterval(fadeIv); fadeIv = null; }
      }
    };

    // iOS unlock naxışı: AudioContext MOUNT anında sinxron yaranır — istifadəçinin
    // İLK toxunuşu gələndə ctx artıq hazırdır və jest daxilində resume olunur.
    // (ctx fetch-dən sonra yaransaydı, ilk jest boş keçərdi — iOS-da sonsuz sükut səbəbi idi)
    const AC: typeof AudioContext | undefined =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AC) {
      const ac = new AC();
      const g = ac.createGain();
      g.gain.value = 0.0001;
      g.connect(ac.destination);
      ctx = ac;
      gain = g;
      engineRef.current = engine;
    }

    (async () => {
      try {
        if (!ctx) throw new Error('no-audio-context');
        const c = ctx;
        const res = await fetch(src);
        if (!res.ok) throw new Error(`fetch-${res.status}`);
        const raw = await res.arrayBuffer();
        if (cancelled) return;
        let buf = await c.decodeAudioData(raw);
        // mono downmix — telefon yaddaşına qənaət
        if (buf.numberOfChannels > 1) {
          const mono = c.createBuffer(1, buf.length, buf.sampleRate);
          const c0 = buf.getChannelData(0);
          const c1 = buf.getChannelData(1);
          const out = mono.getChannelData(0);
          for (let i = 0; i < buf.length; i++) out[i] = (c0[i] + c1[i]) / 2;
          buf = mono;
        }
        if (cancelled) return;
        buffer = buf;
        // ctx artıq açıqdırsa (ilk jest unlock edibsə) səs dərhal başlayır;
        // açılmayıbsa növbəti toxunuş (touchend) unlock edir
        if (stateRef.current.want) waPlay();
      } catch {
        // xarici URL CORS / dekod xətası → HTMLAudio fallback (o halda kilit kartı çıxa bilər)
        if (cancelled) return;
        if (ctx) { try { ctx.close(); } catch { /* */ } ctx = null; gain = null; }
        ha = new Audio(src);
        ha.loop = true;
        ha.preload = 'auto';
        ha.volume = 0;
        ha.onerror = hideBtn;
        ha.addEventListener('canplay', haSeek);
        ha.addEventListener('loadedmetadata', haSeek);
        engineRef.current = engine;
        if (stateRef.current.want) haPlay();
      }
    })();

    return () => {
      cancelled = true;
      if (engineRef.current === engine) engineRef.current = null;
      engine.destroy();
    };
  }, [musicUrl, musicStart]);

  // birbaşa avtoplay cəhdi — bloklanarsa ilk toxunuş (unlock) başladır
  useEffect(() => {
    const id = setTimeout(() => {
      stateRef.current.want = true;
      engineRef.current?.play();
    }, 600);
    return () => clearTimeout(id);
  }, []);

  // davamlı unlock/retry: hər toxunuşda resume (jest daxilində) + hazır olan mahnını başladır.
  // iOS Safari pointerdown-i audio üçün jest saymır — ona görə touchend də dinlənilir.
  const retryPlay = () => {
    const engine = engineRef.current;
    if (stateRef.current.want && engine && !engine.playing()) engine.play();
  };

  useEffect(() => {
    window.addEventListener('touchend', retryPlay, { passive: true });
    window.addEventListener('pointerdown', retryPlay);
    return () => {
      window.removeEventListener('touchend', retryPlay);
      window.removeEventListener('pointerdown', retryPlay);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // yalnız brauzerdə çalır: arxa plana keçəndə dayanır, qayıdanda qaldığı yerdən davam edir
  useEffect(() => {
    const onVis = () => {
      const engine = engineRef.current;
      if (!engine) return;
      if (document.hidden) {
        if (engine.playing()) engine.pause(true);
      } else if (engine.started() && !engine.userPaused()) {
        engine.play();
      }
    };
    const onHide = () => {
      const engine = engineRef.current;
      if (engine && engine.playing()) engine.pause(true);
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onHide);
    };
  }, []);

  const toggle = () => {
    const engine = engineRef.current;
    if (!engine) {
      // mühərrik hələ yüklənir — istək qeydə alınır, hazır olanda başlayar
      stateRef.current.want = true;
      return;
    }
    if (engine.playing()) {
      stateRef.current.want = false;
      engine.pause();
    } else {
      stateRef.current.want = true;
      engine.play();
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

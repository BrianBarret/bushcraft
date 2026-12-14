import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Maximize2,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import { KnotStep } from '../types';

interface Props {
  knotId: string;
  steps: KnotStep[];
  stepIndex: number;
  onSelectStep: (idx: number) => void;
}

const REAL_VIDEO_IDS = new Set(['siberian-hitch', 'bowline', 'figure-eight-loop']);

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export const KnotStepDiagram: React.FC<Props> = ({
  knotId,
  steps,
  stepIndex,
  onSelectStep
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const videoPath = `${baseUrl}videos/${knotId}.mp4`;
  const isFilmed = REAL_VIDEO_IDS.has(knotId);

  // Chargement via fetch() -> Blob URL : garantit la lecture hors ligne sur iOS Safari & Android Chrome
  // (évite les bugs de requêtes HTTP Range avec les Service Workers).
  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    setBlobUrl(null);
    setLoadError(false);
    setCurrentTime(0);

    fetch(videoPath)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
      })
      .catch(() => {
        if (!active) return;
        // Fallback direct sur l'URL si fetch échoue
        setBlobUrl(videoPath);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [videoPath]);

  // Applique la vitesse de lecture (0.5x ralenti ou 1x normal)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = slowMo ? 0.5 : 1;
    }
  }, [slowMo, blobUrl]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const jumpToStep = (idx: number, pauseAfter = true) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, idx));
    onSelectStep(clamped);
    const v = videoRef.current;
    if (!v) return;
    const targetSec = steps[clamped]?.timeSec ?? 0;
    v.currentTime = targetSec;
    setCurrentTime(targetSec);
    if (pauseAfter) {
      v.pause();
      setIsPlaying(false);
    }
  };

  const handleScrub = (val: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = val;
    setCurrentTime(val);
    // Met à jour l'étape active correspondant au curseur
    let matched = 0;
    for (let i = 0; i < steps.length; i++) {
      if (val + 0.05 >= steps[i].timeSec) matched = i;
    }
    if (matched !== stepIndex) onSelectStep(matched);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    setCurrentTime(t);
    let matched = 0;
    for (let i = 0; i < steps.length; i++) {
      if (t + 0.05 >= steps[i].timeSec) matched = i;
    }
    if (matched !== stepIndex) onSelectStep(matched);
  };

  const handleFullscreen = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  };

  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 16,
        overflow: 'hidden'
      }}
    >
      {/* Video viewport */}
      <div
        style={{
          position: 'relative',
          background: '#080e0a',
          height: 268,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        {blobUrl && !loadError ? (
          <video
            ref={videoRef}
            src={blobUrl}
            playsInline
            muted
            loop
            autoPlay
            preload="auto"
            onClick={togglePlay}
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              setDuration(v.duration || 0);
              v.playbackRate = slowMo ? 0.5 : 1;
              v.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
            }}
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setLoadError(true)}
            className="night-tint"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              cursor: 'pointer',
              display: 'block'
            }}
          />
        ) : (
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', padding: 20, textAlign: 'center' }}>
            {loadError ? 'Vidéo indisponible hors ligne — rafraîchis une fois en ligne.' : 'Chargement de la vidéo…'}
          </div>
        )}

        {/* Top-left badge: Step + format */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            pointerEvents: 'none'
          }}
        >
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(12, 18, 14, 0.86)',
              border: '1px solid var(--accent-amber)',
              color: '#fde68a',
              fontSize: '0.75rem',
              fontWeight: 800
            }}
          >
            Étape {stepIndex + 1} / {steps.length}
          </span>
          <span
            style={{
              padding: '4px 8px',
              borderRadius: 999,
              background: 'rgba(12, 18, 14, 0.78)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#a7f3d0',
              fontSize: '0.68rem',
              fontWeight: 700
            }}
          >
            {isFilmed ? 'Vidéo réelle' : `Séquence ${steps.length} étapes`}
          </span>
        </div>

        {/* Fullscreen button */}
        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Plein écran"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            padding: '5px 9px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(12, 18, 14, 0.82)',
            color: '#eff5f0',
            fontSize: '0.72rem',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <Maximize2 size={13} />
        </button>
      </div>

      {/* Interactive Timeline Scrubber */}
      <div
        style={{
          padding: '10px 14px 6px',
          background: 'var(--bg-elevated)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: 10
        }}
      >
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', minWidth: 32 }}>
          {formatSec(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={duration || 10}
          step={0.05}
          value={Math.min(currentTime, duration || 10)}
          onChange={(e) => handleScrub(parseFloat(e.target.value))}
          aria-label="Curseur vidéo"
          style={{
            flex: 1,
            accentColor: 'var(--accent-amber)',
            height: 6,
            cursor: 'pointer'
          }}
        />
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', minWidth: 32, textAlign: 'right' }}>
          {formatSec(duration)}
        </span>
      </div>

      {/* Glove-friendly Video Controls */}
      <div
        style={{
          padding: '6px 12px 10px',
          background: 'var(--bg-elevated)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="btn"
            style={{ minHeight: 38, padding: '0 10px' }}
            onClick={() => jumpToStep(stepIndex - 1, true)}
            disabled={stepIndex === 0}
          >
            <ChevronLeft size={16} /> Préc.
          </button>
          <button
            type="button"
            className="btn btn-primary"
            style={{ minHeight: 38, padding: '0 14px' }}
            onClick={togglePlay}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? 'Pause' : 'Lecture'}
          </button>
          <button
            type="button"
            className="btn"
            style={{ minHeight: 38, padding: '0 10px' }}
            onClick={() => jumpToStep((stepIndex + 1) % steps.length, true)}
          >
            Suiv. <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`btn ${slowMo ? 'btn-primary' : ''}`}
            style={{ minHeight: 38, padding: '0 10px', fontSize: '0.8rem' }}
            onClick={() => setSlowMo((s) => !s)}
            title="Activer le ralenti 0,5×"
          >
            <Gauge size={15} /> {slowMo ? '0,5×' : '1×'}
          </button>
          <button
            type="button"
            className="btn"
            style={{ minHeight: 38, padding: '0 10px' }}
            onClick={() => {
              jumpToStep(0, false);
              videoRef.current?.play().catch(() => {});
              setIsPlaying(true);
            }}
            aria-label="Recommencer"
            title="Recommencer du début"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Clickable Step Jump Pills (exact variable step count: 4, 5, or 6) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${steps.length}, 1fr)`,
          gap: 5,
          padding: '8px 12px',
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        {steps.map((st, idx) => {
          const active = idx === stepIndex;
          return (
            <button
              key={st.title}
              type="button"
              onClick={() => jumpToStep(idx, true)}
              style={{
                height: 32,
                borderRadius: 8,
                border: active ? '1.5px solid var(--accent-amber)' : '1px solid var(--border-subtle)',
                background: active ? 'var(--accent-amber-soft)' : 'var(--bg-surface)',
                color: active ? 'var(--accent-amber)' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div
        style={{
          padding: '4px 10px 6px',
          background: 'var(--bg-elevated)',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.66rem',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}
      >
        Vidéo hors ligne MP4 (Wikimedia Commons CC / Domaine Public) • Clique un numéro pour figer l’étape
      </div>
    </div>
  );
};

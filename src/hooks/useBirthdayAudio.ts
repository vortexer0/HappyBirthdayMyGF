import { useCallback, useEffect, useRef, useState } from 'react';
import { birthdayConfig } from '../data/birthdayConfig';

export interface BirthdayAudioControls {
  isPlaying: boolean;
  toggle: () => void;
  startIfIdle: () => void;
  mode: 'file' | 'musicbox';
}

const HAS_AUDIO_FILE =
  typeof __HAS_OPTIONAL_MUSIC__ !== 'undefined' && Boolean(__HAS_OPTIONAL_MUSIC__);

interface MusicNote {
  freq: number;
  beats: number;
  bass?: number;
}

// Sweet music-box "Happy Birthday" melody in F major
const MELODY: MusicNote[] = [
  // Happy birthday to you
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 587.33, beats: 1.0, bass: 174.61 }, // D5 + F3
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 698.46, beats: 1.0, bass: 261.63 }, // F5 + C4
  { freq: 659.25, beats: 2.0, bass: 196.0 }, // E5 + G3

  // Happy birthday to you
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 587.33, beats: 1.0, bass: 196.0 }, // D5 + G3
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 783.99, beats: 1.0, bass: 261.63 }, // G5 + C4
  { freq: 698.46, beats: 2.0, bass: 174.61 }, // F5 + F3

  // Happy birthday dear SreyPhatt
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 1046.5, beats: 1.0, bass: 174.61 }, // C6 + F3
  { freq: 880.0, beats: 1.0, bass: 220.0 }, // A5 + A3
  { freq: 698.46, beats: 1.0, bass: 233.08 }, // F5 + Bb3
  { freq: 659.25, beats: 1.0 }, // E5
  { freq: 587.33, beats: 2.0, bass: 233.08 }, // D5 + Bb3

  // Happy birthday to you
  { freq: 932.33, beats: 0.75 }, // Bb5
  { freq: 932.33, beats: 0.25 }, // Bb5
  { freq: 880.0, beats: 1.0, bass: 233.08 }, // A5 + Bb3
  { freq: 698.46, beats: 1.0, bass: 174.61 }, // F5 + F3
  { freq: 783.99, beats: 1.0, bass: 196.0 }, // G5 + G3
  { freq: 698.46, beats: 2.5, bass: 174.61 }, // F5 + F3
];

const BEAT_SECONDS = 0.56;
const LOOP_PAUSE_SECONDS = 1.25;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export function useBirthdayAudio(): BirthdayAudioControls {
  const mode: 'file' | 'musicbox' = HAS_AUDIO_FILE ? 'file' : 'musicbox';
  const [isPlaying, setIsPlaying] = useState(false);

  const isPlayingRef = useRef(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);
  const nextNoteTimeRef = useRef(0);

  const clearScheduler = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearTimeout(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  }, []);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (audioCtxRef.current) return audioCtxRef.current;
    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2800;
    filter.Q.value = 0.6;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.16;

    masterGain.connect(filter);
    filter.connect(ctx.destination);

    audioCtxRef.current = ctx;
    masterGainRef.current = masterGain;
    return ctx;
  }, []);

  const playChimeNote = useCallback(
    (ctx: AudioContext, destination: AudioNode, freq: number, startTime: number, duration: number, peakGain: number) => {
      // Pure warm sine fundamental
      const fundamental = ctx.createOscillator();
      const fundGain = ctx.createGain();
      fundamental.type = 'sine';
      fundamental.frequency.setValueAtTime(freq, startTime);

      fundGain.gain.setValueAtTime(0.0001, startTime);
      fundGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.016);
      fundGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration * 1.45, 0.72));

      fundamental.connect(fundGain);
      fundGain.connect(destination);

      fundamental.start(startTime);
      fundamental.stop(startTime + Math.max(duration * 1.5, 0.78));

      // Delicate music-box overtone sparkle (triangle, soft volume)
      const overtone = ctx.createOscillator();
      const overGain = ctx.createGain();
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.linearRampToValueAtTime(peakGain * 0.22, startTime + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(duration * 0.9, 0.45));

      overtone.connect(overGain);
      overGain.connect(destination);

      overtone.start(startTime);
      overtone.stop(startTime + Math.min(duration * 0.95, 0.5));
    },
    [],
  );

  const scheduleMusicBoxLoop = useCallback(() => {
    clearScheduler();
    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (!ctx || !masterGain || !isPlayingRef.current) return;

    const lookAhead = 0.28;
    const now = ctx.currentTime;
    if (nextNoteTimeRef.current < now + 0.04) {
      nextNoteTimeRef.current = now + 0.05;
    }

    while (nextNoteTimeRef.current < now + lookAhead) {
      const note = MELODY[noteIndexRef.current];
      const durationSec = note.beats * BEAT_SECONDS;

      playChimeNote(ctx, masterGain, note.freq, nextNoteTimeRef.current, durationSec, 0.68);
      if (note.bass) {
        playChimeNote(ctx, masterGain, note.bass, nextNoteTimeRef.current, durationSec * 1.5, 0.24);
      }

      nextNoteTimeRef.current += durationSec;
      noteIndexRef.current += 1;

      if (noteIndexRef.current >= MELODY.length) {
        noteIndexRef.current = 0;
        nextNoteTimeRef.current += LOOP_PAUSE_SECONDS;
      }
    }

    schedulerTimerRef.current = window.setTimeout(scheduleMusicBoxLoop, 90);
  }, [clearScheduler, playChimeNote]);

  const startPlayback = useCallback(async () => {
    if (isPlayingRef.current) return;

    if (mode === 'file') {
      let el = audioElRef.current;
      if (!el) {
        el = new Audio(birthdayConfig.optionalAudioPath);
        el.loop = true;
        el.preload = 'auto';
        el.volume = 0.72;
        audioElRef.current = el;
      }

      try {
        await el.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
      } catch {
        // Autoplay may be blocked until a direct user gesture
        isPlayingRef.current = false;
        setIsPlaying(false);
      }
      return;
    }

    const ctx = ensureAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') {
        return;
      }
      isPlayingRef.current = true;
      setIsPlaying(true);
      nextNoteTimeRef.current = ctx.currentTime + 0.06;
      scheduleMusicBoxLoop();
    } catch {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [ensureAudioContext, mode, scheduleMusicBoxLoop]);

  const pausePlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    clearScheduler();

    if (mode === 'file') {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      return;
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      void audioCtxRef.current.suspend().catch(() => {});
    }
  }, [clearScheduler, mode]);

  const toggle = useCallback(() => {
    if (isPlayingRef.current) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  }, [pausePlayback, startPlayback]);

  const startIfIdle = useCallback(() => {
    if (!isPlayingRef.current) {
      void startPlayback();
    }
  }, [startPlayback]);

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      clearScheduler();

      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = '';
        audioElRef.current = null;
      }

      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
        masterGainRef.current = null;
      }
    };
  }, [clearScheduler]);

  return {
    isPlaying,
    toggle,
    startIfIdle,
    mode,
  };
}

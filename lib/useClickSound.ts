"use client";

import { useCallback, useEffect, useRef } from "react";
import { SwitchId } from "./types";

interface ClickProfile {
  /** Percussive "click" layer: filtered noise burst. */
  noiseFreq: number;
  noiseQ: number;
  noiseDecay: number;
  noiseGain: number;
  /** Tonal "body" layer: gives the switch its pitch/weight. */
  toneFreq: number;
  toneDecay: number;
  toneGain: number;
  toneType: OscillatorType;
  /** Overall level for this switch. */
  masterGain: number;
  /** Clicky switches (like Cherry Blue) click on both press AND release. */
  doubleClick?: boolean;
}

// Tuned to approximate the *feel* of each switch, not a literal recording:
// - blue: bright, high-pitched, two-stage click (down-click + up-click)
// - brown: soft tactile "bump" — duller noise, warmer low tone
// - red: light, smooth, minimal tone — linear switches are quieter
// - black: deep, heavy "thock" — same shape as red but lower and louder
// - silent-red: same as red but heavily muffled and much quieter
const CLICK_PROFILES: Record<SwitchId, ClickProfile> = {
  blue: {
    noiseFreq: 3400,
    noiseQ: 5,
    noiseDecay: 0.018,
    noiseGain: 0.55,
    toneFreq: 2200,
    toneDecay: 0.03,
    toneGain: 0.22,
    toneType: "square",
    masterGain: 0.5,
    doubleClick: true,
  },
  brown: {
    noiseFreq: 1400,
    noiseQ: 2.6,
    noiseDecay: 0.028,
    noiseGain: 0.35,
    toneFreq: 480,
    toneDecay: 0.055,
    toneGain: 0.32,
    toneType: "sine",
    masterGain: 0.5,
  },
  red: {
    noiseFreq: 2000,
    noiseQ: 2.2,
    noiseDecay: 0.02,
    noiseGain: 0.28,
    toneFreq: 700,
    toneDecay: 0.028,
    toneGain: 0.12,
    toneType: "sine",
    masterGain: 0.45,
  },
  black: {
    noiseFreq: 900,
    noiseQ: 2.4,
    noiseDecay: 0.032,
    noiseGain: 0.4,
    toneFreq: 340,
    toneDecay: 0.065,
    toneGain: 0.34,
    toneType: "sine",
    masterGain: 0.55,
  },
  "silent-red": {
    noiseFreq: 700,
    noiseQ: 1.6,
    noiseDecay: 0.014,
    noiseGain: 0.1,
    toneFreq: 500,
    toneDecay: 0.02,
    toneGain: 0.06,
    toneType: "sine",
    masterGain: 0.2,
  },
};

const NOISE_BUFFER_DURATION = 0.06;
let cachedNoiseBuffer: AudioBuffer | null = null;

function getNoiseBuffer(ctx: AudioContext) {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * NOISE_BUFFER_DURATION);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

/** Schedules one physical "click" (noise transient + tonal body) at `when`. */
function scheduleClick(
  ctx: AudioContext,
  master: GainNode,
  profile: ClickProfile,
  when: number,
  levelScale: number
) {
  // Percussive layer — a filtered noise burst gives the sharp "tick".
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = profile.noiseFreq;
  bandpass.Q.value = profile.noiseQ;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(profile.noiseGain * levelScale, when);
  noiseGain.gain.exponentialRampToValueAtTime(
    0.001,
    when + profile.noiseDecay
  );

  noise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(when);
  noise.stop(when + profile.noiseDecay + 0.01);

  // Tonal layer — gives the switch its pitch and a bit of body/weight.
  const osc = ctx.createOscillator();
  osc.type = profile.toneType;
  osc.frequency.value = profile.toneFreq;

  const toneGain = ctx.createGain();
  toneGain.gain.setValueAtTime(profile.toneGain * levelScale, when);
  toneGain.gain.exponentialRampToValueAtTime(
    0.001,
    when + profile.toneDecay
  );

  osc.connect(toneGain);
  toneGain.connect(master);
  osc.start(when);
  osc.stop(when + profile.toneDecay + 0.01);
}

/**
 * Plays a short mechanical-keyboard "딸깍" click sound for the given switch.
 *
 * Drop-in replacement instructions:
 * Replace the matching file in /public/sounds (e.g. click-blue.mp3)
 * with a real audio clip using the same file name — no code changes needed.
 * If a file is missing or fails to decode (the shipped placeholders are
 * empty), a synthesized click plays instead — tuned per switch so it still
 * feels like a real keypress rather than a generic beep.
 */
export function useClickSound(
  switchId: SwitchId,
  soundSrc: string,
  quiet = false
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const audio = new Audio(soundSrc);
    audio.preload = "auto";
    audio.volume = quiet ? 0.25 : 0.6;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [soundSrc, quiet]);

  const playSynthClick = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const profile = CLICK_PROFILES[switchId];
      const master = ctx.createGain();
      master.gain.value = profile.masterGain * (quiet ? 0.5 : 1);
      master.connect(ctx.destination);

      const now = ctx.currentTime;
      scheduleClick(ctx, master, profile, now, 1);

      // Clicky switches (blue) fire a second, softer click shortly after —
      // this is what makes them sound distinctly "clicky" vs linear switches.
      if (profile.doubleClick) {
        scheduleClick(ctx, master, profile, now + 0.045, 0.55);
      }

      // Tidy up the per-click graph once it's finished playing.
      window.setTimeout(() => {
        try {
          master.disconnect();
        } catch {
          // Already disconnected — ignore.
        }
      }, 250);
    } catch {
      // Web Audio unavailable — silently skip, the click still registers.
    }
  }, [switchId, quiet]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      playSynthClick();
      return;
    }
    audio.currentTime = 0;
    audio.play().catch(() => {
      playSynthClick();
    });
  }, [playSynthClick]);

  return play;
}

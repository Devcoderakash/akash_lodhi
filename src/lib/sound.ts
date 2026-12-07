import { withBase } from './base';

export type CatSoundKind = 'welcome' | 'soft' | 'playful' | 'purr' | 'sleep';

export interface SoundPreferences {
  enabled: boolean;
  sfxVolume: number; // 0..1 (default 0.45 => 45%)
}

const SESSION_KEY = 'mochi:sound:v2';

const DEFAULT_PREFS: SoundPreferences = {
  enabled: false,
  sfxVolume: 0.45,
};

const CAT_SOUND_PATHS: Record<CatSoundKind, string> = {
  welcome: '/audio/meow-welcome.wav',
  soft: '/audio/meow-soft.wav',
  playful: '/audio/meow-playful.wav',
  purr: '/audio/purr.wav',
  sleep: '/audio/sleep-breath.wav',
};

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function loadSoundPreferences(): SoundPreferences {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SoundPreferences>;
    return {
      enabled: Boolean(parsed.enabled),
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? clamp01(parsed.sfxVolume)
          : DEFAULT_PREFS.sfxVolume,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveSoundPreferences(prefs: SoundPreferences): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(prefs));
  } catch {
    // Session storage may be restricted in private windows.
  }
}

/**
 * Lightweight cat SFX controller for Mochi.
 * Never plays before explicit user interaction, prevents overlapping
 * cat sounds, and cleans up all Audio instances on unmount.
 */
export class MochiSoundController {
  private activeSfx: HTMLAudioElement | null = null;
  private lastPurrAt = 0;
  private prefs: SoundPreferences;

  constructor(initialPrefs: SoundPreferences) {
    this.prefs = { ...initialPrefs };
  }

  setEnabled(enabled: boolean): void {
    this.prefs = { ...this.prefs, enabled };
    saveSoundPreferences(this.prefs);
    if (!enabled) {
      this.pauseAll();
    }
  }

  setSfxVolume(volume: number): void {
    const clamped = clamp01(volume);
    this.prefs = { ...this.prefs, sfxVolume: clamped };
    saveSoundPreferences(this.prefs);

    if (this.activeSfx) {
      this.activeSfx.volume = clamped;
      if (clamped === 0) {
        this.activeSfx.pause();
      }
    }
  }

  playCat(kind: CatSoundKind): void {
    if (!this.prefs.enabled || this.prefs.sfxVolume <= 0) return;
    if (typeof Audio === 'undefined') return;

    const now = Date.now();
    if ((kind === 'purr' || kind === 'sleep') && now - this.lastPurrAt < 1400) {
      return;
    }
    if (kind === 'purr' || kind === 'sleep') {
      this.lastPurrAt = now;
    }

    // Prevent multiple cat sounds from playing simultaneously
    if (this.activeSfx) {
      this.activeSfx.pause();
      this.activeSfx.currentTime = 0;
    }

    const audio = new Audio(withBase(CAT_SOUND_PATHS[kind]));
    audio.volume = this.prefs.sfxVolume;
    audio.addEventListener(
      'ended',
      () => {
        if (this.activeSfx === audio) {
          this.activeSfx = null;
        }
      },
      { once: true },
    );

    this.activeSfx = audio;
    audio.play().catch(() => {
      if (this.activeSfx === audio) {
        this.activeSfx = null;
      }
    });
  }

  pauseAll(): void {
    if (this.activeSfx) {
      this.activeSfx.pause();
      this.activeSfx.currentTime = 0;
      this.activeSfx = null;
    }
  }

  dispose(): void {
    this.pauseAll();
  }
}

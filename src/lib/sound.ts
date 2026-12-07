import { withBase } from './base';

export type CatSoundKind = 'welcome' | 'soft' | 'playful' | 'purr' | 'sleep';

export interface SoundPreferences {
  enabled: boolean;
  ambientVolume: number; // 0..1 (default 0.13 => 13%)
  sfxVolume: number; // 0..1 (default 0.45 => 45%)
}

const SESSION_KEY = 'mochi:sound:v1';

const DEFAULT_PREFS: SoundPreferences = {
  enabled: false,
  ambientVolume: 0.13,
  sfxVolume: 0.45,
};

const CAT_SOUND_PATHS: Record<CatSoundKind, string> = {
  welcome: '/audio/meow-welcome.wav',
  soft: '/audio/meow-soft.wav',
  playful: '/audio/meow-playful.wav',
  purr: '/audio/purr.wav',
  sleep: '/audio/sleep-breath.wav',
};

const AMBIENT_PATH = '/audio/ambient-lullaby.wav';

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
      ambientVolume:
        typeof parsed.ambientVolume === 'number'
          ? clamp01(parsed.ambientVolume)
          : DEFAULT_PREFS.ambientVolume,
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
 * Lightweight audio controller for Mochi.
 * Never autoplays before explicit user interaction, prevents overlapping
 * cat SFX, and cleans up all Audio instances on unmount.
 */
export class MochiSoundController {
  private ambient: HTMLAudioElement | null = null;
  private activeSfx: HTMLAudioElement | null = null;
  private lastPurrAt = 0;
  private prefs: SoundPreferences;

  constructor(initialPrefs: SoundPreferences) {
    this.prefs = { ...initialPrefs };
  }

  private ensureAmbient(): HTMLAudioElement | null {
    if (typeof Audio === 'undefined') return null;
    if (!this.ambient) {
      const audio = new Audio(withBase(AMBIENT_PATH));
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = this.prefs.ambientVolume;
      this.ambient = audio;
    }
    return this.ambient;
  }

  async setEnabled(enabled: boolean): Promise<boolean> {
    this.prefs = { ...this.prefs, enabled };
    saveSoundPreferences(this.prefs);

    if (!enabled) {
      this.pauseAll();
      return false;
    }

    const ambient = this.ensureAmbient();
    if (!ambient) return false;
    ambient.volume = this.prefs.ambientVolume;

    if (this.prefs.ambientVolume > 0) {
      try {
        await ambient.play();
        return true;
      } catch {
        // Autoplay blocked until next user gesture.
        return false;
      }
    }
    return true;
  }

  setAmbientVolume(volume: number): void {
    const clamped = clamp01(volume);
    this.prefs = { ...this.prefs, ambientVolume: clamped };
    saveSoundPreferences(this.prefs);

    if (this.ambient) {
      this.ambient.volume = clamped;
      if (clamped === 0) {
        this.ambient.pause();
      } else if (this.prefs.enabled && this.ambient.paused) {
        this.ambient.play().catch(() => {});
      }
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
    if (this.ambient) {
      this.ambient.pause();
    }
    if (this.activeSfx) {
      this.activeSfx.pause();
      this.activeSfx.currentTime = 0;
      this.activeSfx = null;
    }
  }

  dispose(): void {
    this.pauseAll();
    if (this.ambient) {
      this.ambient.src = '';
      this.ambient = null;
    }
  }
}

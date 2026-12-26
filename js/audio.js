/**
 * Brew & Bloom — Cozy Audio Manager
 * Uses local WAV assets with safe fallback and zero unhandled autoplay errors.
 */

const SFX_PATHS = {
  click: 'assets/audio/sfx/click.wav',
  select: 'assets/audio/sfx/select.wav',
  chime: 'assets/audio/sfx/chime.wav',
};

const MUSIC_PATH = 'assets/audio/music/cozy-pad-loop.wav';

class AudioManager {
  constructor() {
    this.soundEnabled = true;
    this.sfxEnabled = true;
    this.musicEnabled = false;
    this.sfxCache = new Map();
    this.musicAudio = null;
  }

  /**
   * Sync audio manager flags with current settings.
   * @param {{ soundEnabled: boolean, sfxEnabled: boolean, musicEnabled: boolean }} settings
   */
  syncSettings(settings) {
    this.soundEnabled = Boolean(settings.soundEnabled);
    this.sfxEnabled = Boolean(settings.sfxEnabled);
    this.musicEnabled = Boolean(settings.musicEnabled);

    if (!this.soundEnabled || !this.musicEnabled) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
  }

  /**
   * Play a short sound effect by key ('click' | 'select' | 'chime').
   * @param {'click'|'select'|'chime'} name
   */
  playSfx(name) {
    if (!this.soundEnabled || !this.sfxEnabled) return;
    const path = SFX_PATHS[name];
    if (!path) return;

    try {
      let base = this.sfxCache.get(name);
      if (!base) {
        base = new Audio(path);
        base.preload = 'auto';
        this.sfxCache.set(name, base);
      }
      const instance = base.cloneNode();
      instance.volume = name === 'click' ? 0.35 : 0.42;
      const playPromise = instance.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay block until user interaction
        });
      }
    } catch {
      // Fail silently in unsupported audio environments
    }
  }

  /**
   * Start ambient cozy loop if enabled.
   */
  startMusic() {
    if (!this.soundEnabled || !this.musicEnabled) return;

    try {
      if (!this.musicAudio) {
        this.musicAudio = new Audio(MUSIC_PATH);
        this.musicAudio.loop = true;
        this.musicAudio.volume = 0.22;
      }
      const playPromise = this.musicAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay block until user interaction
        });
      }
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Pause ambient loop cleanly.
   */
  stopMusic() {
    if (!this.musicAudio) return;
    try {
      this.musicAudio.pause();
    } catch {
      // Ignore
    }
  }
}

export const audioManager = new AudioManager();

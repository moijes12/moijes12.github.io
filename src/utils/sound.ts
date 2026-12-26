/**
 * Lightweight Web Audio synthesizer for optional retro RPG UI sounds.
 * Strictly muted by default and respects user toggle + browser autoplay policy.
 */

export type SoundEffect =
  | 'hover'
  | 'select'
  | 'filter'
  | 'copy'
  | 'xp'
  | 'levelup'
  | 'toggle'
  | 'close';

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.play('toggle');
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public play(effect: SoundEffect): void {
    if (!this.enabled) return;

    switch (effect) {
      case 'hover':
        this.tone(620, 0.03, 'square', 0.015);
        break;
      case 'select':
        this.tone(520, 0.06, 'triangle', 0.04, 0, 740);
        break;
      case 'filter':
        this.tone(440, 0.05, 'square', 0.02, 0, 660);
        break;
      case 'copy':
        this.tone(587.33, 0.06, 'triangle', 0.04, 0);
        this.tone(880, 0.09, 'triangle', 0.04, 0.06);
        break;
      case 'xp':
        this.tone(523.25, 0.06, 'triangle', 0.03, 0);
        this.tone(659.25, 0.08, 'triangle', 0.03, 0.05);
        break;
      case 'levelup':
        this.tone(523.25, 0.08, 'square', 0.025, 0);
        this.tone(659.25, 0.08, 'square', 0.025, 0.08);
        this.tone(783.99, 0.08, 'square', 0.025, 0.16);
        this.tone(1046.5, 0.18, 'triangle', 0.04, 0.24);
        break;
      case 'toggle':
        this.tone(360, 0.05, 'triangle', 0.03, 0, 540);
        break;
      case 'close':
        this.tone(480, 0.06, 'triangle', 0.025, 0, 260);
        break;
    }
  }
}

export const soundEngine = new RetroSoundEngine();

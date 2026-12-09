// Global 8D Spatial Web Audio Engine supporting multiple ambient soundscapes & arcade FX

export type AmbientPresetId = 'neural-pulse' | 'digital-forest' | 'arcade-atmosphere';

export interface AmbientPreset {
  id: AmbientPresetId;
  label: string;
  description: string;
}

export const AMBIENT_PRESETS: AmbientPreset[] = [
  {
    id: 'neural-pulse',
    label: 'Neural Pulse',
    description: 'Deep harmonic drone with rhythmic sub-pulse',
  },
  {
    id: 'digital-forest',
    label: 'Digital Forest',
    description: 'Warm crystalline pentatonic shimmer & spatial drift',
  },
  {
    id: 'arcade-atmosphere',
    label: 'Arcade Atmosphere',
    description: 'Retro-futuristic synth pad with gentle arpeggio',
  },
];

interface AudioStateSnapshot {
  playing: boolean;
  preset: AmbientPresetId;
}

class GlobalAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeTimers: number[] = [];
  private ambientPlaying = false;
  private currentPreset: AmbientPresetId = 'neural-pulse';
  private listeners = new Set<(state: AudioStateSnapshot) => void>();

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return null;
        this.ctx = new AudioCtor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public subscribe(fn: (state: AudioStateSnapshot) => void): () => void {
    this.listeners.add(fn);
    fn({ playing: this.ambientPlaying, preset: this.currentPreset });
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    const snapshot: AudioStateSnapshot = {
      playing: this.ambientPlaying,
      preset: this.currentPreset,
    };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public isAmbientPlaying(): boolean {
    return this.ambientPlaying;
  }

  public getPreset(): AmbientPresetId {
    return this.currentPreset;
  }

  public setPreset(preset: AmbientPresetId, autoStart = true): void {
    const changed = this.currentPreset !== preset;
    this.currentPreset = preset;

    if (this.ambientPlaying && changed) {
      this.cleanupAmbientNodes(true);
      this.ambientPlaying = false;
      this.startAmbient();
      return;
    }

    if (!this.ambientPlaying && autoStart) {
      this.startAmbient();
      return;
    }

    this.notify();
  }

  public toggleAmbient(): boolean {
    if (this.ambientPlaying) {
      this.stopAmbient();
    } else {
      this.startAmbient();
    }
    return this.ambientPlaying;
  }

  private cleanupAmbientNodes(immediate = false): void {
    for (const timerId of this.activeTimers) {
      window.clearInterval(timerId);
    }
    this.activeTimers = [];

    const nodes = [...this.activeNodes];
    this.activeNodes = [];
    const gainNode = this.ambientGain;
    this.ambientGain = null;

    if (!this.ctx) return;

    const releaseNodes = () => {
      for (const node of nodes) {
        try {
          if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {
          // Ignore already stopped nodes
        }
      }
      try {
        gainNode?.disconnect();
      } catch {
        // Ignore disconnect error
      }
    };

    if (immediate || !gainNode) {
      releaseNodes();
      return;
    }

    try {
      const now = this.ctx.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(Math.max(0.0005, gainNode.gain.value), now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(releaseNodes, 380);
    } catch {
      releaseNodes();
    }
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.ambientPlaying) return;

    try {
      const now = ctx.currentTime;
      const ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.0001, now);
      ambientGain.gain.exponentialRampToValueAtTime(0.06, now + 1.0);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';

      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      const lfoGain = ctx.createGain();

      if (panner) {
        filter.connect(panner);
        panner.connect(ambientGain);
        lfo.connect(lfoGain);
        lfoGain.connect(panner.pan);
      } else {
        filter.connect(ambientGain);
      }

      ambientGain.connect(this.masterGain);

      const createdNodes: AudioNode[] = [filter, lfo, lfoGain];
      if (panner) createdNodes.push(panner);

      if (this.currentPreset === 'neural-pulse') {
        filter.frequency.setValueAtTime(420, now);
        lfo.frequency.setValueAtTime(0.14, now);
        lfoGain.gain.setValueAtTime(0.68, now);

        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(73.42, now); // D2

        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(110.0, now); // A2

        // Gentle sub-pulse modulation
        const pulseLfo = ctx.createOscillator();
        pulseLfo.type = 'sine';
        pulseLfo.frequency.setValueAtTime(0.65, now);
        const pulseGain = ctx.createGain();
        pulseGain.gain.setValueAtTime(140, now);
        pulseLfo.connect(pulseGain);
        pulseGain.connect(filter.frequency);

        osc1.connect(filter);
        osc2.connect(filter);

        osc1.start(now);
        osc2.start(now);
        pulseLfo.start(now);
        createdNodes.push(osc1, osc2, pulseLfo, pulseGain);
      } else if (this.currentPreset === 'digital-forest') {
        filter.frequency.setValueAtTime(920, now);
        lfo.frequency.setValueAtTime(0.1, now);
        lfoGain.gain.setValueAtTime(0.75, now);

        const pad1 = ctx.createOscillator();
        pad1.type = 'sine';
        pad1.frequency.setValueAtTime(146.83, now); // D3

        const pad2 = ctx.createOscillator();
        pad2.type = 'sine';
        pad2.frequency.setValueAtTime(220.0, now); // A3

        pad1.connect(filter);
        pad2.connect(filter);
        pad1.start(now);
        pad2.start(now);
        createdNodes.push(pad1, pad2);

        // Soft pentatonic crystalline chimes
        const scale = [440, 523.25, 587.33, 659.25, 783.99, 880];
        const chimeTimer = window.setInterval(() => {
          if (!this.ambientPlaying || !this.ctx || !this.ambientGain) return;
          try {
            const t = this.ctx.currentTime;
            const chimeOsc = this.ctx.createOscillator();
            const chimeEnv = this.ctx.createGain();
            chimeOsc.type = 'sine';
            chimeOsc.frequency.setValueAtTime(
              scale[Math.floor(Math.random() * scale.length)],
              t
            );
            chimeEnv.gain.setValueAtTime(0.0001, t);
            chimeEnv.gain.exponentialRampToValueAtTime(0.28, t + 0.08);
            chimeEnv.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
            chimeOsc.connect(chimeEnv);
            chimeEnv.connect(filter);
            chimeOsc.start(t);
            chimeOsc.stop(t + 1.85);
          } catch {
            // Ignore transient chime error
          }
        }, 1900);
        this.activeTimers.push(chimeTimer);
      } else {
        // Arcade Atmosphere: lush synth chord pad + subtle retro arpeggio pulse
        filter.frequency.setValueAtTime(680, now);
        lfo.frequency.setValueAtTime(0.22, now);
        lfoGain.gain.setValueAtTime(0.7, now);

        const bass = ctx.createOscillator();
        bass.type = 'sawtooth';
        bass.frequency.setValueAtTime(65.41, now); // C2

        const fifth = ctx.createOscillator();
        fifth.type = 'triangle';
        fifth.frequency.setValueAtTime(196.0, now); // G3

        bass.connect(filter);
        fifth.connect(filter);
        bass.start(now);
        fifth.start(now);
        createdNodes.push(bass, fifth);

        const arpNotes = [261.63, 329.63, 392.0, 523.25]; // C4 E4 G4 C5
        let step = 0;
        const arpTimer = window.setInterval(() => {
          if (!this.ambientPlaying || !this.ctx || !this.ambientGain) return;
          try {
            const t = this.ctx.currentTime;
            const arpOsc = this.ctx.createOscillator();
            const arpEnv = this.ctx.createGain();
            arpOsc.type = 'triangle';
            arpOsc.frequency.setValueAtTime(arpNotes[step % arpNotes.length], t);
            step += 1;
            arpEnv.gain.setValueAtTime(0.0001, t);
            arpEnv.gain.exponentialRampToValueAtTime(0.18, t + 0.03);
            arpEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
            arpOsc.connect(arpEnv);
            arpEnv.connect(filter);
            arpOsc.start(t);
            arpOsc.stop(t + 0.45);
          } catch {
            // Ignore transient arp error
          }
        }, 520);
        this.activeTimers.push(arpTimer);
      }

      lfo.start(now);
      this.ambientGain = ambientGain;
      this.activeNodes = createdNodes;
      this.ambientPlaying = true;
      this.notify();
    } catch {
      this.ambientPlaying = false;
      this.notify();
    }
  }

  public stopAmbient(): void {
    if (!this.ambientPlaying) return;
    this.cleanupAmbientNodes(false);
    this.ambientPlaying = false;
    this.notify();
  }

  public playSfx(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.08
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainLevel, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio block errors
    }
  }
}

export const audioManager = new GlobalAudioManager();

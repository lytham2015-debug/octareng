// Web Audio API Synthesizer for high quality sound effects without external MP3 assets

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  private isSoundEnabled: boolean = true;
  private isMusicEnabled: boolean = false;
  private bgMusicOscillator: OscillatorNode | null = null;

  constructor() {
    // Lazy audio context initialization on user interaction
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSoundEnabled(enabled: boolean) {
    this.isSoundEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.isMusicEnabled = enabled;
  }

  // Play a crisp click tone
  public playClick() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  }

  // Play pleasant major chord arpeggio for correct answer
  public playCorrect() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);

        gain.gain.setValueAtTime(0, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.2, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  public playSuccess() {
    this.playCorrect();
  }

  // Play low gentle double-thud for wrong answer
  public playWrong() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now); // A3
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.25); // Down to C3

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  // Play metallic coin drop effect
  public playCoin() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }

  // Play grand triumph level up fanfare
  public playLevelUp() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Fanfare notes: G4, C5, E5, G5, C6 held
      const sequence = [
        { freq: 392.00, time: 0, duration: 0.12 },
        { freq: 523.25, time: 0.12, duration: 0.12 },
        { freq: 659.25, time: 0.24, duration: 0.12 },
        { freq: 783.99, time: 0.36, duration: 0.15 },
        { freq: 1046.50, time: 0.51, duration: 0.6 }
      ];

      sequence.forEach(item => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(item.freq, now + item.time);

        gain.gain.setValueAtTime(0, now + item.time);
        gain.gain.linearRampToValueAtTime(0.25, now + item.time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + item.time + item.duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + item.time);
        osc.stop(now + item.time + item.duration);
      });
    } catch (e) {}
  }

  public playFanfare() {
    this.playLevelUp();
  }

  // Play reward unlock or mystery chest open sound
  public playReward() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const freq = 600 + i * 200;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);

        gain.gain.setValueAtTime(0.15, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.15);
      }
    } catch (e) {}
  }

  // Play clear, cheerful & recognizable chime for daily study reminder
  public playReminder() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Cheerful, bright 4-note ascending chime (G5 -> C6 -> E6 -> G6) with harmonic sparkle
      const chord = [
        { freq: 783.99, time: 0, duration: 0.45, vol: 0.35 },    // G5
        { freq: 1046.50, time: 0.12, duration: 0.45, vol: 0.38 }, // C6
        { freq: 1318.51, time: 0.24, duration: 0.5, vol: 0.4 },  // E6
        { freq: 1567.98, time: 0.36, duration: 0.8, vol: 0.45 }, // G6 (sustained ringing bell)
        { freq: 2093.00, time: 0.40, duration: 0.7, vol: 0.25 }  // C7 sparkle overtone
      ];

      chord.forEach(({ freq, time, duration, vol }) => {
        // Main fundamental tone (Sine)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + time);

        gain.gain.setValueAtTime(vol, now + time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + time + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + duration);

        // Warm harmonic overtone (Triangle) for extra clarity and body
        const harmOsc = ctx.createOscillator();
        const harmGain = ctx.createGain();
        harmOsc.type = 'triangle';
        harmOsc.frequency.setValueAtTime(freq * 2, now + time);

        harmGain.gain.setValueAtTime(vol * 0.25, now + time);
        harmGain.gain.exponentialRampToValueAtTime(0.001, now + time + duration * 0.7);

        harmOsc.connect(harmGain);
        harmGain.connect(ctx.destination);

        harmOsc.start(now + time);
        harmOsc.stop(now + time + duration * 0.7);
      });
    } catch (e) {}
  }

  // Play joyous celebratory fanfare for completing 10/10 questions
  public playCelebrationFanfare() {
    if (!this.isSoundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Cheerful, uplifting triumph fanfare (C5 -> E5 -> G5 -> C6 -> E6 sustained)
      const sequence = [
        { freq: 523.25, time: 0, duration: 0.13, vol: 0.28 },     // C5
        { freq: 659.25, time: 0.13, duration: 0.13, vol: 0.3 },   // E5
        { freq: 783.99, time: 0.26, duration: 0.13, vol: 0.32 },  // G5
        { freq: 1046.50, time: 0.39, duration: 0.18, vol: 0.35 }, // C6
        { freq: 880.00, time: 0.57, duration: 0.12, vol: 0.25 },  // A5
        { freq: 1046.50, time: 0.69, duration: 0.14, vol: 0.32 }, // C6
        { freq: 1318.51, time: 0.83, duration: 0.65, vol: 0.4 }   // E6 (ringing sustained celebratory note)
      ];

      sequence.forEach(({ freq, time, duration, vol }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + time);

        gain.gain.setValueAtTime(0, now + time);
        gain.gain.linearRampToValueAtTime(vol, now + time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + time + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + duration);

        // Harmonizing sparkle bell overtone for high notes
        if (time >= 0.69) {
          const bellOsc = ctx.createOscillator();
          const bellGain = ctx.createGain();
          bellOsc.type = 'sine';
          bellOsc.frequency.setValueAtTime(freq * 1.5, now + time);
          bellGain.gain.setValueAtTime(vol * 0.2, now + time);
          bellGain.gain.exponentialRampToValueAtTime(0.001, now + time + duration);
          bellOsc.connect(bellGain);
          bellGain.connect(ctx.destination);
          bellOsc.start(now + time);
          bellOsc.stop(now + time + duration);
        }
      });
    } catch (e) {}
  }
}

export const sounds = new SoundEffectsManager();

// Synthesized high-tech UI sounds using Web Audio API

class SoundService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private ambientNode: OscillatorNode[] = [];
  private ambientGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;

  constructor() {
    // AudioContext will be initialized on first user interaction due to browser policies
  }

  private initCtx() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      // Setup Analyser for visual feedback in case any UI wants it
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopAmbient();
    } else {
      this.startAmbient();
    }
    localStorage.setItem("portfolio_muted", muted ? "true" : "false");
  }

  public getMuteState() {
    return this.isMuted;
  }

  // Brief hover beep
  public playHover() {
    this.initCtx();
    if (this.isMuted || !this.ctx) return;
    if (this.ctx.state === "suspended") return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {
      // Ignore audio errors
    }
  }

  // Click chime
  public playClick() {
    this.initCtx();
    if (this.isMuted || !this.ctx) return;
    
    // Resume context if suspended (safely bypass browser policies upon user click)
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1000, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      // Ignore audio errors
    }
  }

  // Success chime (high pitch double-beep)
  public playSuccess() {
    this.initCtx();
    if (this.isMuted || !this.ctx) return;
    if (this.ctx.state === "suspended") return;

    try {
      const now = this.ctx.currentTime;
      
      // Beep 1
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(600, now);
      osc1.frequency.setValueAtTime(900, now + 0.05);
      gain1.gain.setValueAtTime(0.05, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start();
      osc1.stop(now + 0.15);
    } catch (e) {
      // Ignore audio errors
    }
  }

  // Hologram sweep chime for transitions
  public playSweep() {
    this.initCtx();
    if (this.isMuted || !this.ctx) return;
    if (this.ctx.state === "suspended") return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.45);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.02, this.ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.45);
    } catch (e) {
      // Ignore audio errors
    }
  }

  // Interactive ambient synth pad (futuristic sci-fi hum)
  public startAmbient() {
    this.initCtx();
    if (this.isMuted || !this.ctx) return;

    if (this.ctx.state === "suspended") {
      // Keep trying on click/scroll
      return;
    }

    if (this.ambientNode.length > 0) return; // Already running

    try {
      const now = this.ctx.currentTime;
      this.ambientGain = this.ctx.createGain();
      // Very low volume ambient pad
      this.ambientGain.gain.setValueAtTime(0, now);
      this.ambientGain.gain.linearRampToValueAtTime(0.08, now + 2.0); // Slow fade-in

      // 55Hz (A1) oscillator - base note
      const osc1 = this.ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(55, now);
      
      // 82.4Hz (E2) oscillator - fifth harmony
      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(82.4, now);

      // Low pass filter to make it sound warm and deep
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(110, now); // Low frequency filter cutoff

      // Connect everything
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(this.ambientGain);
      
      if (this.analyser) {
        this.ambientGain.connect(this.analyser);
      }
      this.ambientGain.connect(this.ctx.destination);

      osc1.start();
      osc2.start();

      this.ambientNode = [osc1, osc2];
    } catch (e) {
      // Ignore
    }
  }

  public stopAmbient() {
    if (this.ambientNode.length > 0) {
      try {
        this.ambientNode.forEach(node => node.stop());
      } catch (e) {}
      this.ambientNode = [];
    }
    this.ambientGain = null;
  }
}

// Export singleton instance
export const Sound = new SoundService();

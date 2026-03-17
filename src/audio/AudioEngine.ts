let instance: AudioEngine | null = null;

export class AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  chordGain: GainNode;
  bassGain: GainNode;
  drumGain: GainNode;

  private constructor() {
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.7;
    this.masterGain.connect(this.ctx.destination);

    this.chordGain = this.ctx.createGain();
    this.chordGain.gain.value = 0.5;
    this.chordGain.connect(this.masterGain);

    this.bassGain = this.ctx.createGain();
    this.bassGain.gain.value = 0.6;
    this.bassGain.connect(this.masterGain);

    this.drumGain = this.ctx.createGain();
    this.drumGain.gain.value = 0.5;
    this.drumGain.connect(this.masterGain);
  }

  static getInstance(): AudioEngine {
    if (!instance) {
      instance = new AudioEngine();
    }
    return instance;
  }

  async resume(): Promise<void> {
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  get currentTime(): number {
    return this.ctx.currentTime;
  }
}

import { midiToFreq } from '../utils';

interface EnvelopeParams {
  attack: number;
  decay: number;
  sustain: number;
  release: number;
}

const DEFAULT_ENVELOPE: EnvelopeParams = {
  attack: 0.01,
  decay: 0.1,
  sustain: 0.3,
  release: 0.08,
};

export function playNote(
  ctx: AudioContext,
  destination: AudioNode,
  midi: number,
  startTime: number,
  duration: number,
  type: OscillatorType = 'sawtooth',
  envelope: EnvelopeParams = DEFAULT_ENVELOPE,
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = type;
  osc.frequency.value = midiToFreq(midi);

  filter.type = 'lowpass';
  filter.frequency.value = 2000;
  filter.Q.value = 1;

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);

  const { attack, decay, sustain, release } = envelope;
  const t = startTime;

  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.3, t + attack);
  gain.gain.linearRampToValueAtTime(0.3 * sustain, t + attack + decay);
  gain.gain.setValueAtTime(0.3 * sustain, t + duration - release);
  gain.gain.linearRampToValueAtTime(0, t + duration);

  osc.start(t);
  osc.stop(t + duration + 0.01);
}

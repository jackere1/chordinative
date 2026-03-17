import { midiToFreq } from '../utils';
import type { TonePreset } from '@/constants/tones';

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

/** Simple single-oscillator note (used by BassSynth) */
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

/** Multi-oscillator note driven by a TonePreset */
export function playTonedNote(
  ctx: AudioContext,
  destination: AudioNode,
  midi: number,
  startTime: number,
  duration: number,
  tone: TonePreset,
): void {
  const freq = midiToFreq(midi);
  const { attack, decay, sustain, release } = tone.envelope;
  const t = startTime;

  const filter = ctx.createBiquadFilter();
  filter.type = tone.filter.type;
  filter.frequency.value = tone.filter.frequency;
  filter.Q.value = tone.filter.Q;
  filter.connect(destination);

  for (const oscDef of tone.oscillators) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = oscDef.type;
    osc.frequency.value = freq;
    osc.detune.value = oscDef.detune;

    osc.connect(gain);
    gain.connect(filter);

    const peak = 0.25 * oscDef.gainScale;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + attack);
    gain.gain.linearRampToValueAtTime(peak * sustain, t + attack + decay);
    gain.gain.setValueAtTime(peak * sustain, t + duration - release);
    gain.gain.linearRampToValueAtTime(0, t + duration);

    osc.start(t);
    osc.stop(t + duration + 0.05);
  }
}

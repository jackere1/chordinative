import { AudioEngine } from './AudioEngine';
import { playChord } from './synth/ChordSynth';
import { playBassLine } from './synth/BassSynth';
import { scheduleDrumBar } from './drums/DrumMachine';
import { buildChord } from '@/engine/chordBuilder';
import { DRUM_PATTERNS } from '@/constants/drums';
import { TONE_PRESETS } from '@/constants/tones';
import type { ChordSlot } from '@/types/progression';
import type { VoicingMode, BassMode, DrumPatternName, ToneName } from '@/types/playback';

export interface SequencerState {
  bars: ChordSlot[];
  bpm: number;
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
  tone: ToneName;
  swing: number; // 0-100
}

type PositionCallback = (bar: number, beat: number) => void;

export class Sequencer {
  private engine: AudioEngine;
  private intervalId: number | null = null;
  private nextBarTime = 0;
  private currentBar = 0;
  private isRunning = false;
  private getState: () => SequencerState;
  private onPosition: PositionCallback;

  constructor(getState: () => SequencerState, onPosition: PositionCallback) {
    this.engine = AudioEngine.getInstance();
    this.getState = getState;
    this.onPosition = onPosition;
  }

  start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.currentBar = 0;
    this.nextBarTime = this.engine.currentTime + 0.05;
    this.schedule();
    this.intervalId = window.setInterval(() => this.schedule(), 25);
  }

  stop(): void {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.currentBar = 0;
    this.onPosition(0, 0);
  }

  private schedule(): void {
    const state = this.getState();
    const barDuration = (60 / state.bpm) * 4; // 4 beats per bar
    const lookahead = 0.1; // schedule 100ms ahead

    while (this.nextBarTime < this.engine.currentTime + lookahead) {
      const barIndex = this.currentBar % state.bars.length;
      const slot = state.bars[barIndex];

      if (slot?.chord) {
        const notes = buildChord(slot.chord.root, slot.chord.type);
        const tonePreset = TONE_PRESETS.find(t => t.name === state.tone) ?? TONE_PRESETS[0]!;

        playChord(
          this.engine.ctx,
          this.engine.chordGain,
          notes,
          state.voicing,
          this.nextBarTime,
          barDuration * 0.95,
          tonePreset,
        );

        playBassLine(
          this.engine.ctx,
          this.engine.bassGain,
          notes[0]!,
          state.bassMode,
          this.nextBarTime,
          barDuration,
        );
      }

      const pattern = DRUM_PATTERNS.find(p => p.name === state.drumPattern) ?? DRUM_PATTERNS[0]!;
      scheduleDrumBar(
        this.engine.ctx,
        this.engine.drumGain,
        pattern,
        this.nextBarTime,
        barDuration,
        state.swing,
      );

      this.onPosition(barIndex, 0);
      this.nextBarTime += barDuration;
      this.currentBar++;
    }
  }
}

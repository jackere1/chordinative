export type VoicingMode = 'block' | 'arp-up' | 'arp-down' | 'arp-wave' | 'strum' | 'spread';
export type BassMode = 'root' | 'pulse' | 'walking' | 'octave' | 'arpeggio' | 'syncopated' | 'off';
export type DrumPatternName = 'none' | 'basic' | 'rock' | 'hiphop' | 'trap' | 'bossa' | 'waltz' | 'shuffle' | 'disco' | 'reggaeton' | 'lofi' | 'afrobeat';
export type ToneName = 'piano' | 'epiano' | 'organ' | 'synth-pad' | 'bright' | 'warm';

export interface DrumPattern {
  name: DrumPatternName;
  label: string;
  steps: number;
  tracks: {
    kick: boolean[];
    snare: boolean[];
    hihat: boolean[];
    openhat?: boolean[];
  };
}

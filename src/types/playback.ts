export type VoicingMode = 'block' | 'arp-up' | 'arp-down' | 'arp-wave';
export type BassMode = 'root' | 'pulse' | 'walking' | 'octave' | 'off';
export type DrumPatternName = 'basic' | 'rock' | 'hiphop' | 'trap' | 'bossa' | 'waltz' | 'shuffle';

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

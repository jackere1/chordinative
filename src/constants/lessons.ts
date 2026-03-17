import type { ChordDef } from '@/types/music';
import type { VoicingMode, BassMode, DrumPatternName } from '@/types/playback';

export interface LessonChordExample {
  label: string;
  chords: ChordDef[];
  bpm: number;
  voicing: VoicingMode;
}

export interface LessonPreset {
  chords: ChordDef[];
  bpm: number;
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
}

export interface LessonStep {
  type: 'text' | 'example' | 'tryit';
  content?: string;
  example?: LessonChordExample;
  preset?: LessonPreset;
  tryitLabel?: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  steps: LessonStep[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'first-progression',
    number: 1,
    title: 'Your First Progression',
    subtitle: 'No theory. Just feel.',
    description: "Pick 4 chords. Hear them loop. That's it. This is how songwriters actually start.",
    steps: [
      {
        type: 'text',
        content: "Forget scales. Forget sheet music. Every song you've ever loved started with someone playing a few chords and going \"...that sounds nice.\" Let's do exactly that.",
      },
      {
        type: 'example',
        example: {
          label: 'C – Am – F – G',
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
            { root: 'G', type: 'Major' },
          ],
          bpm: 110,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "That's a complete song foundation. Hundreds of hits use exactly these four chords. The order matters, but for now, just notice how it feels — it moves, it comes home.",
      },
      {
        type: 'text',
        content: "Here's another flavor — same concept, totally different mood:",
      },
      {
        type: 'example',
        example: {
          label: 'Am – F – C – G',
          chords: [
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
          ],
          bpm: 100,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "Same four chords, different starting point — and it feels completely different. Starting on a minor chord makes it darker, more emotional. You already know more than you think.",
      },
      {
        type: 'tryit',
        tryitLabel: 'Build your own 4-chord loop',
        preset: {
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
            { root: 'G', type: 'Major' },
          ],
          bpm: 110,
          voicing: 'block',
          bassMode: 'root',
          drumPattern: 'basic',
        },
      },
    ],
  },
  {
    id: 'why-chords-pull',
    number: 2,
    title: 'Why Some Chords Pull',
    subtitle: 'The gravity of music.',
    description: "Some chords want to go somewhere. The V→I resolution is the strongest pull in all of music.",
    steps: [
      {
        type: 'text',
        content: "Play a G chord by itself. Let it ring. Feel that? It's restless. It wants to move somewhere. Now listen to what happens when it resolves:",
      },
      {
        type: 'example',
        example: {
          label: 'G → C (Resolution)',
          chords: [
            { root: 'G', type: 'Major' },
            { root: 'C', type: 'Major' },
          ],
          bpm: 80,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "That feeling of \"arriving home\" — that's V→I resolution. G is the V (dominant), C is the I (tonic, home). This pull is the engine behind almost all Western music.",
      },
      {
        type: 'text',
        content: "Now feel the difference when the dominant has a 7th — it makes the pull even stronger:",
      },
      {
        type: 'example',
        example: {
          label: 'G7 → C (Stronger pull)',
          chords: [
            { root: 'G', type: '7th' },
            { root: 'C', type: 'Major' },
          ],
          bpm: 80,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "The added b7 note in G7 creates more tension, which makes the resolution to C even more satisfying. This is why classical composers always use V7→I at the end of pieces.",
      },
      {
        type: 'tryit',
        tryitLabel: 'Try building a I–IV–V–I cadence',
        preset: {
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'F', type: 'Major' },
            { root: 'G', type: '7th' },
            { root: 'C', type: 'Major' },
          ],
          bpm: 100,
          voicing: 'block',
          bassMode: 'root',
          drumPattern: 'basic',
        },
      },
    ],
  },
  {
    id: 'pop-formula',
    number: 3,
    title: 'The Pop Formula',
    subtitle: 'Four chords that wrote a thousand hits.',
    description: "I–V–vi–IV. Once you hear it, you'll recognize it everywhere. Literally everywhere.",
    steps: [
      {
        type: 'text',
        content: "There's a progression so common in pop music that comedians have written sketches about it. It's I–V–vi–IV. In the key of C, that's:",
      },
      {
        type: 'example',
        example: {
          label: 'C – G – Am – F (The Pop Formula)',
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
          ],
          bpm: 120,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "\"Let It Be,\" \"No Woman No Cry,\" \"With or Without You,\" \"Someone Like You\" — all variations of this. The reason it works: it starts confident (I), lifts up (V), gets emotional (vi, the minor chord), then builds tension (IV) before looping back home.",
      },
      {
        type: 'text',
        content: "Same formula, different key — hear how it keeps the same energy:",
      },
      {
        type: 'example',
        example: {
          label: 'G – D – Em – C (Same formula in G)',
          chords: [
            { root: 'G', type: 'Major' },
            { root: 'D', type: 'Major' },
            { root: 'E', type: 'Minor' },
            { root: 'C', type: 'Major' },
          ],
          bpm: 120,
          voicing: 'block',
        },
      },
      {
        type: 'tryit',
        tryitLabel: 'Play with the Pop Formula',
        preset: {
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
          ],
          bpm: 120,
          voicing: 'block',
          bassMode: 'pulse',
          drumPattern: 'basic',
        },
      },
    ],
  },
  {
    id: 'minor-keys',
    number: 4,
    title: 'Minor Keys, Major Feelings',
    subtitle: 'Same chords, different starting point.',
    description: "Starting on a minor chord transforms the entire mood. The same notes become a different story.",
    steps: [
      {
        type: 'text',
        content: "Here's a secret: every major key has a \"relative minor\" that uses the exact same chords. The key of C major and A minor share every single note. The only difference is where you start.",
      },
      {
        type: 'example',
        example: {
          label: 'C – G – Am – F (Major feel)',
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
          ],
          bpm: 110,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "Now the exact same chords, but starting from Am:",
      },
      {
        type: 'example',
        example: {
          label: 'Am – F – C – G (Minor feel)',
          chords: [
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
          ],
          bpm: 110,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "Same four chords. Completely different emotional landscape. The first feels uplifting, anthemic. The second feels bittersweet, dramatic. This is why \"Someone Like You\" (vi–IV–I–V) hits different from \"Let It Be\" (I–V–vi–IV) — same chords, different starting chord.",
      },
      {
        type: 'tryit',
        tryitLabel: 'Experiment with starting points',
        preset: {
          chords: [
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
          ],
          bpm: 110,
          voicing: 'block',
          bassMode: 'pulse',
          drumPattern: 'basic',
        },
      },
    ],
  },
  {
    id: 'jazz-secret',
    number: 5,
    title: 'The Jazz Secret',
    subtitle: 'ii–V–I: three chords that unlock jazz.',
    description: "Jazz sounds complex, but 90% of it is built on one simple engine: the ii–V–I progression.",
    steps: [
      {
        type: 'text',
        content: "Jazz can seem intimidating — all those extended chords, the improvisation, the \"rules.\" But here's the thing: almost every jazz song is built on one core move. ii–V–I. That's it. Learn this, and jazz opens up.",
      },
      {
        type: 'example',
        example: {
          label: 'Dm7 – G7 – Cmaj7 (ii–V–I)',
          chords: [
            { root: 'D', type: 'Min7' },
            { root: 'G', type: '7th' },
            { root: 'C', type: 'Maj7' },
          ],
          bpm: 120,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "Hear how smooth that is? The ii (Dm7) sets up the V (G7), which has that strong pull we learned about, resolving to the I (Cmaj7). The 7th chords add color — they're what make it sound \"jazzy\" instead of \"pop.\"",
      },
      {
        type: 'text',
        content: "Now the minor version — this is the backbone of minor jazz tunes. Listen for the half-diminished chord (ø) — it has a darker, more mysterious tension:",
      },
      {
        type: 'example',
        example: {
          label: 'Dø – G7 – Cm (Minor ii–V–i)',
          chords: [
            { root: 'D', type: 'm7b5' },
            { root: 'G', type: '7th' },
            { root: 'C', type: 'Minor' },
          ],
          bpm: 120,
          voicing: 'block',
        },
      },
      {
        type: 'tryit',
        tryitLabel: 'Try a jazz ii–V–I with walking bass',
        preset: {
          chords: [
            { root: 'D', type: 'Min7' },
            { root: 'G', type: '7th' },
            { root: 'C', type: 'Maj7' },
            { root: 'C', type: 'Maj7' },
          ],
          bpm: 130,
          voicing: 'block',
          bassMode: 'walking',
          drumPattern: 'shuffle',
        },
      },
    ],
  },
  {
    id: 'color-chords',
    number: 6,
    title: 'Color Chords',
    subtitle: 'Same progression, richer palette.',
    description: "Take any simple progression and add 7ths, 9ths, or sus chords. Same bones, way more color.",
    steps: [
      {
        type: 'text',
        content: "You already know I–V–vi–IV. Now let's paint it with richer colors. Instead of plain triads, we'll upgrade to extended chords — same structure, totally different vibe.",
      },
      {
        type: 'text',
        content: "Start with the basic version you know:",
      },
      {
        type: 'example',
        example: {
          label: 'C – G – Am – F (Basic)',
          chords: [
            { root: 'C', type: 'Major' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Minor' },
            { root: 'F', type: 'Major' },
          ],
          bpm: 90,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "Now the same thing with 7ths — hear how it becomes warmer, more sophisticated:",
      },
      {
        type: 'example',
        example: {
          label: 'Cmaj7 – G – Am7 – Fmaj7 (With 7ths)',
          chords: [
            { root: 'C', type: 'Maj7' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Min7' },
            { root: 'F', type: 'Maj7' },
          ],
          bpm: 90,
          voicing: 'block',
        },
      },
      {
        type: 'text',
        content: "And now with add9 and sus chords — this is the lo-fi / neo-soul sound:",
      },
      {
        type: 'example',
        example: {
          label: 'Cadd9 – G – Am7 – Fmaj7 (Neo-soul color)',
          chords: [
            { root: 'C', type: 'Add9' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Min7' },
            { root: 'F', type: 'Maj7' },
          ],
          bpm: 85,
          voicing: 'arp-wave',
        },
      },
      {
        type: 'text',
        content: "Same bones — I–V–vi–IV. But each version tells a different story. Triads are direct and clear. 7ths add warmth and depth. Add9 and sus chords add shimmer and atmosphere. This is what \"color chords\" means — you're not changing the structure, you're changing the palette.",
      },
      {
        type: 'tryit',
        tryitLabel: 'Color a progression yourself',
        preset: {
          chords: [
            { root: 'C', type: 'Maj7' },
            { root: 'G', type: 'Major' },
            { root: 'A', type: 'Min7' },
            { root: 'F', type: 'Maj7' },
          ],
          bpm: 88,
          voicing: 'block',
          bassMode: 'pulse',
          drumPattern: 'hiphop',
        },
      },
    ],
  },
  {
    id: 'build-your-own',
    number: 7,
    title: 'Build Your Own',
    subtitle: 'You have the tools. Now create.',
    description: "Everything you've learned so far — resolution, the pop formula, jazz moves, color chords — applied freely.",
    steps: [
      {
        type: 'text',
        content: "You now understand more about how chords work than most people who took years of classical lessons. Let's put it all together.",
      },
      {
        type: 'text',
        content: "Here are some starting points to experiment with. Each one uses concepts from previous lessons:",
      },
      {
        type: 'text',
        content: "Start with a mood: Want something uplifting? Start on a major chord (I). Want something emotional? Start on a minor chord (vi). Want tension? Start on a dominant 7th (V7).",
      },
      {
        type: 'text',
        content: "Use resolution: If you play a V chord (or V7), follow it with I. That's your strongest move. If you want to delay the resolution, add a IV before it: I–IV–V–I.",
      },
      {
        type: 'text',
        content: "Add color gradually: Start with plain triads to find a progression you like. Then swap in 7ths, add9, or sus chords to taste. Not every chord needs to be colorful — sometimes a plain major chord hits hardest.",
      },
      {
        type: 'tryit',
        tryitLabel: 'Open the practice page and build something',
        preset: {
          chords: [
            { root: 'C', type: 'Maj7' },
            { root: 'A', type: 'Min7' },
            { root: 'D', type: 'Min7' },
            { root: 'G', type: '7th' },
          ],
          bpm: 100,
          voicing: 'block',
          bassMode: 'walking',
          drumPattern: 'basic',
        },
      },
    ],
  },
];

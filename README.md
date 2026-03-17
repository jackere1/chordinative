# Chordinative

Interactive chord progression builder and music theory trainer.

Built for people who learned piano classically but never understood why chords work — they could read sheets but couldn't play the melody in their head.

## Philosophy

You learn music by making music, not by memorizing flashcards. Most theory resources dump the circle of fifths, key signatures, and interval tables on beginners. That's like learning grammar before speaking a single sentence. Chordinative flips it — you hear chords, feel how they pull toward each other, build loops that actually sound like real songs, and absorb theory through doing.

## Features

**Practice Page**
- 16 chord types: Major, Minor, 7th, Maj7, Min7, Sus4, Sus2, Dim, Aug, Add9, 6th, Min6, m7b5 (half-dim), Dim7, 9th, 7sus4
- All 12 roots (C through B, including sharps)
- 16 genre presets: Pop, Jazz, Lo-fi, Blues, Bossa Nova, Trap, Classical, and more
- 10 famous song presets: Let It Be, Autumn Leaves, Blue Bossa, Hallelujah, and more
- 7 drum patterns, 5 bass modes, 4 voicing modes
- BPM control (50–180), live-adjustable during playback
- 2–8 bar progressions, editable while looping

**Lessons Page**
- 7 interactive lessons that teach chord progressions through playing
- Playable chord examples embedded in each lesson
- "Try it yourself" buttons that load presets into the practice page
- Progress tracking via localStorage

**Design**
- Dual notation: C/D/E and До/Ре/Ми (Russian solfège) — toggle anytime
- Sound-first: everything is clickable and audible
- Chord types grouped by category: Triads, Suspended, Seventh, Extended/Color
- Collapsible theory guide: chord formulas, Nashville numbers, common moves, note mapping

**Technical**
- All audio synthesized via Web Audio API — zero external assets
- Works offline after first load
- Dark theme optimized for focused practice

## Tech Stack

- **Vite 6** + **React 19** + **TypeScript 5.7**
- **Zustand 5** for state management (4 stores)
- **React Router 7** for page routing
- **CSS Modules** for scoped styling
- **Web Audio API** for all audio synthesis

3 runtime dependencies. No audio samples. No CDN. No backend.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
├── audio/           # Web Audio engine (AudioEngine, Sequencer, synths, drums)
├── engine/          # Pure music logic (chord builder, voicing, bass line)
├── store/           # Zustand stores (progression, playback, sound, UI, lessons)
├── hooks/           # React hooks (audio, playback, chord preview, shortcuts)
├── constants/       # Data (chords, genres, songs, drums, lessons, theory)
├── types/           # TypeScript type definitions
├── components/
│   ├── layout/      # AppShell, Header (shared navigation)
│   ├── practice/    # PracticePage (main practice tool)
│   ├── lessons/     # LessonsPage, LessonView, InteractiveExample
│   ├── progression/ # Timeline, ChordSlot
│   ├── chordPicker/ # Root selector, grouped type grid
│   ├── genres/      # Genre presets + Famous song presets
│   ├── sound/       # Voicing, bass, drum selectors
│   ├── transport/   # Play/stop, BPM, bar count
│   ├── theory/      # Collapsible theory guide with tabs
│   └── shared/      # Button, Slider, Panel primitives
└── utils/           # Notation formatting, localStorage helpers
```

## Audio Architecture

Audio is fully decoupled from React. The `Sequencer` uses a lookahead scheduling pattern (25ms interval, 100ms lookahead via `AudioContext.currentTime`) and reads state from Zustand stores via `getState()` — no React renders involved in audio scheduling.

- **ChordSynth**: Sawtooth oscillators with low-pass filter and ADSR envelope
- **BassSynth**: Triangle wave, 5 playing modes
- **DrumMachine**: Kick (sine pitch sweep), snare (noise + sine), hihat (bandpass noise)

## Who It's For

- Piano students who learned classical but never learned chord-based playing
- Self-learners who tried YouTube theory courses and got overwhelmed
- Anyone who thinks they're "not gifted" at music — they just had the wrong curriculum
- People who learned music in the Russian solfège system (До-Ре-Ми) and struggle with C-D-E resources

## License

MIT

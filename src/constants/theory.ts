export const NASHVILLE_NUMBERS = [
  { number: 'I', role: 'Tonic', quality: 'Major', example: 'C in key of C' },
  { number: 'ii', role: 'Supertonic', quality: 'Minor', example: 'Dm in key of C' },
  { number: 'iii', role: 'Mediant', quality: 'Minor', example: 'Em in key of C' },
  { number: 'IV', role: 'Subdominant', quality: 'Major', example: 'F in key of C' },
  { number: 'V', role: 'Dominant', quality: 'Major', example: 'G in key of C' },
  { number: 'vi', role: 'Submediant', quality: 'Minor', example: 'Am in key of C' },
  { number: 'vii°', role: 'Leading Tone', quality: 'Diminished', example: 'Bdim in key of C' },
];

export const COMMON_MOVES = [
  {
    name: 'I – V – vi – IV',
    description: 'The most common pop progression. Sounds optimistic, anthemic.',
    genres: ['Pop', 'Rock', 'EDM'],
    example: 'C – G – Am – F',
  },
  {
    name: 'I – IV – V – I',
    description: 'The most basic cadence in Western music. Home → away → tension → home.',
    genres: ['Classical', 'Country', 'Folk'],
    example: 'C – F – G – C',
  },
  {
    name: 'ii – V – I',
    description: 'The backbone of jazz harmony. Creates strong forward motion to the tonic.',
    genres: ['Jazz', 'Bossa Nova', 'Neo-Soul'],
    example: 'Dm7 – G7 – Cmaj7',
  },
  {
    name: 'iiø – V – i (Minor)',
    description: 'The minor key ii-V-i. Half-diminished tension resolving through the dominant to minor home.',
    genres: ['Jazz', 'Classical', 'Film Score'],
    example: 'Dø – G7 – Cm',
  },
  {
    name: 'I – vi – IV – V',
    description: 'The 1950s progression. Nostalgic, gentle, endlessly singable.',
    genres: ['Ballad', 'Pop', 'Doo-wop'],
    example: 'C – Am – F – G',
  },
  {
    name: 'vi – IV – I – V',
    description: 'Minor start gives a bittersweet feel. Huge in modern pop.',
    genres: ['Pop', 'EDM', 'Cinematic'],
    example: 'Am – F – C – G',
  },
  {
    name: 'I – V – vi – iii – IV',
    description: 'Canon progression. Baroque origin, still used everywhere.',
    genres: ['Classical', 'Pop', 'Wedding'],
    example: 'C – G – Am – Em – F',
  },
  {
    name: 'i – VI – III – VII',
    description: 'Andalusian cadence. Dark, dramatic, cinematic.',
    genres: ['Cinematic', 'Trap', 'Metal'],
    example: 'Am – F – C – G',
  },
  {
    name: 'V → I (Resolution)',
    description: 'The strongest pull in music. Dominant wants to go home.',
    genres: ['All'],
    example: 'G → C (in key of C)',
  },
];

export const NOTE_MAPPING = [
  { latin: 'C',  cyrillic: 'До' },
  { latin: 'D',  cyrillic: 'Ре' },
  { latin: 'E',  cyrillic: 'Ми' },
  { latin: 'F',  cyrillic: 'Фа' },
  { latin: 'G',  cyrillic: 'Соль' },
  { latin: 'A',  cyrillic: 'Ля' },
  { latin: 'B',  cyrillic: 'Си' },
];

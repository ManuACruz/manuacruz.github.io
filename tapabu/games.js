// Tapabú games. Adding a game = adding an entry here.
//
// media: the first item is the gallery cover; the rest show as thumbnails in
// the detail panel. Kinds:
//   { kind: 'tile',  icon: 'media/x.png', bg: '#hex' }        placeholder: icon on a colour
//   { kind: 'image', src: 'media/x.gif', alt: '...' }          png / jpg / gif
//   { kind: 'video', webm: 'media/x.webm', mp4: 'media/x.mp4', poster: 'media/x.jpg' }
//
// preview (optional): a short looping clip of the game being played. It opens the detail
// panel, beside the goals; the gallery card keeps the cover. Make all three files from one
// screen recording with `node tools/make-preview.mjs <recording> <game id>`:
//   preview: { webm: 'media/x-preview.webm', mp4: 'media/x-preview.mp4', poster: 'media/x-preview.jpg' }
// Give both: phones that cannot play WebM (older iPhones) take the MP4. If neither plays,
// the panel shows the cover instead.
//
// age: a key of AGES (colour-coded tag).
//
// versions (optional): a game that comes in several versions is still one entry. Its panel
// then lists them after the goals, each with its own link, instead of one Play button:
//   versions: { title: '...', list: [{ name, text, url, icon }] }
// The icons are copies of each version's own icon.svg; copy them again if those change.

export const AGES = {
  '1-3': { label: 'Ages 1–3', className: 'age-sun' },
  '2-5': { label: 'Ages 2–5', className: 'age-mint' },
  '5-7': { label: 'Ages 5–7', className: 'age-lilac' },
};

export const GAMES = [
  {
    id: 'light-up',
    name: 'Light-Up',
    age: '1-3',
    url: 'lightup/',
    tagline: 'Touch a sleepy face to light it up and make it sing.',
    preview: { webm: 'media/light-up-preview.webm', mp4: 'media/light-up-preview.mp4', poster: 'media/light-up-preview.jpg' },
    media: [{ kind: 'tile', icon: 'media/lightup-icon.png', bg: '#c9d3ff', alt: 'Light-Up' }],
    goals: [
      { title: 'Cause and effect', text: 'every touch gets an answer.' },
      { title: 'Pre-writing', text: 'from taps to careful traces.' },
      { title: 'Hand–eye coordination', text: 'touch here, light here.' },
      { title: 'Feelings', text: 'faces to read and name.' },
      { title: 'Instruments', text: 'meet a new one every level.' },
      { title: 'Calm focus', text: 'no score, no fail.' },
    ],
  },
  {
    id: 'chimpun',
    name: 'Chimpún',
    age: '1-3',
    url: 'chimpun/',
    tagline: 'Put the wooden figures on the mats and they play a song together.',
    preview: { webm: 'media/chimpun-preview.webm', mp4: 'media/chimpun-preview.mp4', poster: 'media/chimpun-preview.jpg' },
    media: [{ kind: 'tile', icon: 'media/chimpun-band.svg', bg: '#ffe7ad', alt: 'Chimpún' }],
    goals: [
      { title: 'Cause and effect', text: 'a figure on a mat starts to play.' },
      { title: 'Rhythm', text: 'whatever lands, lands in time.' },
      { title: 'Listening', text: 'hear each instrument join and leave.' },
      { title: 'Grasp and place', text: 'drag a figure, or just tap it.' },
      { title: 'Kinds of music', text: 'a band, a lullaby, salsa, an orchestra.' },
      { title: 'Beginnings and endings', text: 'clear the mats and the audience claps.' },
    ],
    versions: {
      title: 'Six ways to play',
      list: [
        { name: 'Band', text: 'The band: six animals and a bright, bouncy song.', url: 'chimpun/', icon: 'media/chimpun-band.svg' },
        { name: 'Nana', text: 'The lullaby: sleepy figures and a slow song for winding down.', url: 'chimpun/nana/', icon: 'media/chimpun-nana.svg' },
        { name: 'Chachachá', text: 'Salsa: tropical animals with congas, piano and trumpet.', url: 'chimpun/chachacha/', icon: 'media/chimpun-chachacha.svg' },
        { name: 'Tutti', text: 'The orchestra: Beethoven, Mozart and Vivaldi take turns.', url: 'chimpun/tutti/', icon: 'media/chimpun-tutti.svg' },
        { name: 'Cacharros', text: 'The kitchen: pots, spoons and glasses bang out a tune.', url: 'chimpun/cacharros/', icon: 'media/chimpun-cacharros.svg' },
        { name: 'Chapuzón', text: 'The sea: sea animals play a calypso.', url: 'chimpun/chapuzon/', icon: 'media/chimpun-chapuzon.svg' },
      ],
    },
  },
  {
    id: 'papepi',
    name: 'Papepi',
    age: '2-5',
    url: 'papepi/',
    tagline: 'Paint little odd creatures and build up your garden.',
    preview: { webm: 'media/papepi-preview.webm', mp4: 'media/papepi-preview.mp4', poster: 'media/papepi-preview.jpg' },
    media: [{ kind: 'tile', icon: 'media/papepi-icon.png', bg: '#ffd6e6', alt: 'Papepi' }],
    goals: [
      { title: 'First words', text: 'creatures chat in simple syllables to copy.' },
      { title: 'Creativity', text: 'every face is their own.' },
      { title: 'Colours', text: 'a new palette to name each visit.' },
      { title: 'Fine motor', text: 'brush, roller and cloth.' },
      { title: 'Curiosity', text: 'every visit hides something new.' },
      { title: 'Music', text: 'every stroke plays a note.' },
    ],
  },
];

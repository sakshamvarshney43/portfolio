export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string;
}

// Track 1 is wired to the file already in public/assets.
// Tracks 2 and 3 are placeholder slots — drop your own royalty-free mp3s
// into public/assets/ with these exact filenames (or edit the paths below)
// and they'll show up in the playlist automatically.
export const tracks: Track[] = [
  {
    id: "aruarian-dance",
    title: "Aruarian Dance",
    artist: "Nujabes",
    src: "/assets/aruarian dance.mp3",
    cover: "/assets/aruarian-dance.webp",
  },
  {
    id: "a-walk",
    title: "A Walk",
    artist: "",
    src: "/assets/A Walk.mp3",
    cover: "/assets/Awalk.jpg",
  },
  {
    id: "track-3",
    title: "Add your track",
    artist: "Drop an mp3 in public/assets",
    src: "/assets/track-3.mp3",
    cover: "/assets/aruarian-dance.webp",
  },
];

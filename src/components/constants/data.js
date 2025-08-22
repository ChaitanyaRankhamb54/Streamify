export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Movies", path: "/movies" },
  { name: "Shows", path: "/shows" },
  { name: "Songs", path: "/songs" },
  { name: "Podcasts", path: "/podcasts" }
];

export const homeSliderItems = [
  // 🎬 Movies
  {
    type: "movie",
    title: "Oppenheimer",
    poster: "/assets/movies/oppenheimer.jpg",
    description: "A biopic about J. Robert Oppenheimer, father of the atomic bomb.",
    rating: 8.9,
    releaseDate: "2023-07-21",
  },
  {
    type: "movie",
    title: "Barbie",
    poster: "/assets/movies/barbie.jpg",
    description: "Barbie leaves Barbieland to explore the real world.",
    rating: 7.3,
    releaseDate: "2023-07-21",
  },

  // 📺 Shows
  {
    type: "show",
    title: "Stranger Things",
    poster: "/assets/shows/strangerthings.jpg",
    description: "A group of kids uncover supernatural mysteries in Hawkins.",
    seasons: 4,
    rating: 8.7,
  },
  {
    type: "show",
    title: "The Last of Us",
    poster: "/assets/shows/thelastofus.jpg",
    description: "A gripping survival story in a post-apocalyptic world.",
    seasons: 1,
    rating: 8.8,
  },

  // 🎵 Songs
  {
    type: "song",
    title: "Flowers",
    poster: "/assets/songs/flowers.jpg",
    description: "Hit song by Miley Cyrus about self-love and independence.",
    artist: "Miley Cyrus",
    releaseDate: "2023-01-12",
  },
  {
    type: "song",
    title: "Calm Down",
    poster: "/assets/songs/calmdown.jpg",
    description: "Viral Afrobeat song by Rema and Selena Gomez.",
    artist: "Rema, Selena Gomez",
    releaseDate: "2022-08-25",
  },

  // 🎙️ Podcasts
  {
    type: "podcast",
    title: "The Daily",
    poster: "/assets/podcasts/thedaily.jpg",
    description: "News and analysis from The New York Times.",
    host: "Michael Barbaro",
  },
  {
    type: "podcast",
    title: "Huberman Lab",
    poster: "/assets/podcasts/hubermanlab.jpg",
    description: "Science-based tools for health and productivity.",
    host: "Andrew Huberman",
  },
];

export const genres = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "History",
  "Horror",
  "Music",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
];

import React from 'react'
import { useNavigate } from 'react-router-dom'

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const openMoviePlayer = () => {
    navigate(`/Movies/${movie.id}`);
  }

  return (
    <div
      className="relative group w-[160px] h-[240px] rounded-xl overflow-hidden shadow-md cursor-pointer"
      onClick={openMoviePlayer}
    >
      {/* Movie Poster */}
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-active:scale-95 group-active:duration-200"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90"></div>

      {/* Movie Title */}
      <div className="absolute bottom-0 p-3 w-full text-start">
        <p className="text-sm md:text-base font-semibold text-white truncate">
          {movie.title}
        </p>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-xl ring-0 ring-red-500/50 group-hover:ring-4 transition-all duration-300"></div>
    </div>
  )
}

export default MovieCard

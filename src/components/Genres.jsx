import React from 'react'
import { movieData } from '../constants/mediaDataset'
import GenresListCard from './GenresListCard';

const Genres = ({ id }) => {
  const movie = movieData.find((movie) => movie.id === Number(id));

  return (
    <div className="flex flex-wrap flex-col p-4 rounded-2xl bg-[#242424] border border-[#363636] max-sm:w-full">
      {/* Title Label */}
      <h3 className="text-gray-400 text-lg font-medium tracking-wide uppercase">
        Genres
      </h3>

      {/* Movie Name & Poster */}
      <div className="grid max-sm:grid-cols-2 grid-cols-3 items-center gap-6 mt-5">
        {
          movie.genres.map((genre, index) => (
            <GenresListCard key={index} genre={genre} />
          ))
        }
      </div>
    </div>
  )
}

export default Genres
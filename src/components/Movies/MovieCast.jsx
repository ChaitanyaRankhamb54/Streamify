import React from 'react'
import { movieData } from '../../constants/mediaDataset'
import MovieCharacterCard from './MovieCharacterCard';

const MovieCast = ({ id }) => {
  const movie = movieData.find((movie) => movie.id === Number(id));
  return (
    <div className="flex flex-col p-4 rounded-2xl bg-[#242424] border border-[#363636] mt-5">
      {/* Title Label */}
      <h3 className="text-gray-400 text-lg font-medium tracking-wide uppercase">
        Movie Cast
      </h3>
      <div className="grid mt-4 px-5 max-sm:grid-cols-2 max-sm:gap-5 max-md:grid-cols-3 max-lg:grid-cols-3 max-2xl:grid-cols-4 grid-cols-4">
        {
          movie.cast.map((item, index) => (
            <MovieCharacterCard key={index} item={item} />
          ))
        }
      </div>

    </div>
  )
}

export default MovieCast
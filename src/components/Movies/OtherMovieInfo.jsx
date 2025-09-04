import React from 'react'
import { movieData } from '../../constants/mediaDataset'

const OtherMovieInfo = ({ id }) => {
  const movie = movieData.find((movie) => movie.id === Number(id));
  return (
    <div className='flex flex-col p-4 rounded-2xl bg-[#242424] w-full border border-[#363636] justify-center items-start'>
      {/* Title Label */}
      <h3 className="text-gray-400 text-lg font-medium tracking-wide uppercase">
        Other Details
      </h3>
      <div className='flex flex-col mt-2 text-gray-300  max-md:text-[16px] max-lg:text-16px] max-xl:text-lg max-2xl:text-[18px] text-[18px]'>
        <p>Directed by - {movie.director}</p>
        <p>Released On - {movie.release_date}</p>
        <p>Rating - {movie.rating}</p>
      </div>
    </div>
  )
}

export default OtherMovieInfo
import React from 'react'
import { movieData } from '../constants/mediaDataset'

const Description = ({ id }) => {
  const movie = movieData.find((movie) => movie.id === Number(id));

  return (
    <div className="flex flex-col p-4 rounded-2xl bg-[#242424] w-full border border-[#363636]">
      { /* heading */}
      <h3 className="text-gray-400 text-lg font-medium tracking-wide uppercase">
        Description
      </h3>
      {/* movie description */}
      <p className='text-gray-300 text-justify mt-2 max-md:text-[16px] max-xl:text-lg max-2xl:text-[18px] text-[18px]'
      >{movie.description}</p>
    </div>
  )
}

export default Description
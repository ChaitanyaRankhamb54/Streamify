import React from 'react'
import { movieData } from '../../constants/mediaDataset'

const MovieCharacterCard = ({ item }) => {
  console.log(item.profile_path);

  return (
    <div className='flex flex-col justify-center items-center mb-5'>
      <img
        src={item.profile_path}
        alt={item.name}
        className='flex rounded-lg max-lg:w-[100px] max-2xl:w-[120px]'
      />
      <div className='flex flex-col text-center text-lg text-gray-300 mt-2 max-lg:text-[16px] max-xl:text-[18px] max-2xl:text-[16px] '>
        <p className='font-semibold'>{item.name}</p>
        <p>as</p>
        <p className='font-semibold'>{item.character}</p>
      </div>
    </div>
  )
}

export default MovieCharacterCard
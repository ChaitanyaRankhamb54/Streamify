import React from 'react'

const GenresListCard = ({ genre }) => {
  return (
    <div className='flex  justify-center items-center py-1 px-3 rounded-2xl bg-black/50 border border-gray-500'>
      <p className='text-gray-200 opacity-90 max-md:text-[16px] max-xl:text-lg max-2xl:text-[18px]'
      >{genre}</p>
    </div>
  )
}

export default GenresListCard
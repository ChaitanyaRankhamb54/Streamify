import React from 'react'
import TitleCard from '../TitleCard'
import Description from '../Description'
import Genres from '../Genres'
import OtherMovieInfo from './OtherMovieInfo'
import MovieCast from './MovieCast'

const MovieDetails = ({ id }) => {
  return (
    <section className='mt-10 max-md:mx-0 max-md:p-6 max-lg:mx-12 max-xl:mx-[10%] max-2xl:mx-[15%]'>
      <div className="flex">
        <h2 className="text-2xl text-white font-semibold"
        >About Movie</h2>
      </div>
      <div className="grid gap-5 mt-4 max-sm:grid-cols-1  max-md:grid-cols-2 max-lg:grid-cols-2 max-2xl:gap-10 max-xl:grid-cols-2 max-2xl:grid-cols-2 ">
        <TitleCard id={id} />
        <Description id={id} />
        <Genres id={id} />
        <OtherMovieInfo id={id} />
      </div>
      <MovieCast id={id} />
    </section>
  )
}

export default MovieDetails
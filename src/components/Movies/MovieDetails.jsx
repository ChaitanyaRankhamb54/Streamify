import React, { useRef, useState } from 'react'
import TitleCard from '../TitleCard'
import Description from '../Description'
import Genres from '../Genres'
import OtherMovieInfo from './OtherMovieInfo'
import MovieCast from './MovieCast'
import { X, ChevronDown, ChevronUp } from 'lucide-react'

const MovieDetails = ({ id }) => {
  const [showMoviedetails, setShowMovieDetails] = useState(true);
  const movieDetailsRef = useRef();

  const showandhidemoviedetails = () => {
    setShowMovieDetails(!showMoviedetails);
    console.log(showMoviedetails);
    

    if (!showMoviedetails) {
      movieDetailsRef.current.style.height = '100px';
      movieDetailsRef.current.style.overflow = 'hidden';
    } else {
      movieDetailsRef.current.style.height = 'auto';
      movieDetailsRef.current.style.overflow = 'auto';
    }
  }

  return (
    <section 
    className='mt-10 max-md:mx-0 max-md:p-6 max-lg:mx-12 max-xl:mx-[10%] max-2xl:mx-[15%] mx-[15%] bg-[#121212] border border-[#363636] p-5 rounded-xl h-[100px] overflow-y-auto scrollbar-hide::-webkit-scrollbar scrollbar-hide'
    ref={movieDetailsRef}
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl text-white font-semibold"
        >About Movie</h2>
        <button className='rounded-full bg-transparent p-1 hover:bg-[#242424] active:scale-80 active:transition-transform active:duration-300'>
          {
            showMoviedetails ? 
            <ChevronUp className='text-white' onClick={showandhidemoviedetails} />
            :
            <ChevronDown className='text-white' onClick={showandhidemoviedetails} />
          }
        </button>
      </div>
      <div className="grid grid-cols-2 gap-5 mt-4 max-sm:grid-cols-1  max-md:grid-cols-2 max-lg:grid-cols-2 max-2xl:gap-10 max-xl:grid-cols-2 max-2xl:grid-cols-2 ">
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
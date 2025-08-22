import React from 'react'
import Navbar from '../Navbar';
import SearchBar from '../SearchBar';
import MovieCategorySection from './MovieCategorySection';
import { genres } from '../constants/data';

const Movies = () => {
  return (
    <>
      <Navbar />
      <SearchBar />
      {genres.map((genre, index) => (
        <React.Fragment key={index}>
          <MovieCategorySection genre={genre} />
        </React.Fragment>
      ))}

    </>
  )
}

export default Movies

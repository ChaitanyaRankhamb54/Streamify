import React from 'react'
import Navbar from '../../components/Navbar';
import SearchBar from '../../components/SearchBar';
import MovieCategorySection from '../../constants/MovieCategorySection';
import { genres } from '../../constants/data';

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

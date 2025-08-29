import React from 'react'
import Navbar from '../../components/Navbar';
import SearchBar from '../../components/SearchBar';
import MovieCategorySection from '../../components/Movies/MovieCategorySection';
import { genres } from '../../constants/data';

const Movies = () => {
  return (
    <>
      <Navbar />
      <SearchBar placeholder="Search movies..." />
      {genres.map((genre, index) => (
        <React.Fragment key={index}>
          <MovieCategorySection genre={genre} />
        </React.Fragment>
      ))}

    </>
  )
}

export default Movies

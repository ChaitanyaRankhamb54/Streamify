import React from 'react'
import CompanyLogo from '../../components/CompanyLogo'
import MoviePlayer from '../../components/Movies/MoviePlayer'
import { useParams } from 'react-router-dom';
import MovieDetails from '../../components/Movies/MovieDetails';
import Genres from '../../components/Genres';
import RecommendedMovies from '../../components/Movies/recommendedMovies';

const SeeMovies = () => {
  const { id } = useParams();
  return (
    <>
      <CompanyLogo />
      <MoviePlayer id={id} />
      <MovieDetails id={id} />
      <RecommendedMovies id={id} />
    </>
  )
}

export default SeeMovies
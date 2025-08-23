import React from 'react'
import CompanyLogo from '../../components/CompanyLogo'
import MoviePlayer from '../../components/MoviePlayer'
import { useParams } from 'react-router-dom';

const SeeMovies = () => {
  const { id } = useParams();
  return (
    <>
      <CompanyLogo />
      <MoviePlayer id={id} />
    </>
  )
}

export default SeeMovies
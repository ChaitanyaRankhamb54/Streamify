import React from 'react'
import { useParams } from 'react-router-dom'
import { movieData } from '../../constants/mediaDataset';

const MovieBackdrop = ({ id }) => {

  console.log(id);
  
  const movie = movieData.find((movie) => movie.id === Number(id));
  console.log("movie details: " , movie);
  

  return (
    <div>
      <img
      src={movie.backdrop}
      alt={movie.name}
       />
    </div>
  )
}

export default MovieBackdrop
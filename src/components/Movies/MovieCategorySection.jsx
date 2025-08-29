// src/components/MoviesSection.jsx
import React from "react";
import { movieData } from "../../constants/mediaDataset";
import MovieCard from "./MovieCard";

const MovieCategorySection = ({ genre }) => {
  return (
    <section className="bg-transparent scrollbar-hide overflow-x-scroll text-white my-15 flex flex-col justify-center items-start w-full h-auto px-4">
      {/* Section Title */}
      <div className="flex justify-between items-center w-full">
        <h2 className="max-sm:text-md max-md:text-lg max-lg:text-xl text-2xl font-bold mb-4">{genre + " Movies"}</h2>
        <button className="max-sm:text-sm text-md text-gray-400 hover:text-white bg-transparent cursor-pointer absolute right-4">See More</button>
      </div>

      {/* Movie Cards Container */}
      <div className="flex space-x-4 overflow-x-scroll scrollbar-hide ">
        {movieData
          .filter((movie) => movie.genres.includes(genre))
          .map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
      </div>
    </section>
  );
};

export default MovieCategorySection;

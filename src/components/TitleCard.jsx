import React from "react";
import { movieData } from "../constants/mediaDataset";

const TitleCard = ({ id }) => {
  const movie = movieData.find((movie) => movie.id === Number(id));

  if (!movie) return null;

  return (
    <div className="flex flex-col p-4 rounded-2xl bg-[#242424] border border-[#363636] max-sm:w-full max-h-[180px]">
      {/* Title Label */}
      <h3 className="text-gray-400 text-lg font-medium tracking-wide uppercase">
        Title
      </h3>

      {/* Movie Name & Poster */}
      <div className="flex justify-between items-center gap-6">
        <h2 className="text-white text-2xl font-bold tracking-wide">
          {movie.title}
        </h2>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-[80px] object-cover rounded-md shadow-md  max-lg:w-[70px]"
        />
      </div>
    </div>
  );
};

export default TitleCard;

import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { movieData } from "../constants/mediaDataset";
import { useRef } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = ({ placeholder }) => {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setQuery(value);

    if (value.trim() === "") {
      setFiltered([]);
    } else {
      const searchValue = value.toLowerCase().trim();
      const results = movieData.filter((movie) => {
        return (
           movie.title.toLowerCase().includes(searchValue) 
          // movie.genres.some((genre) =>
          //   genre.toLowerCase() === searchValue
          //  ) ||
          //  movie.director.toLowerCase() === searchValue 
          // movie.cast.some((actor) => {
          //   const actorNameParts = actor.name.toLowerCase().split(" ");
          //   return actorNameParts.some((parts) => parts.includes(searchValue))
          // })
        );
      });

      setFiltered(results);
    }
  };

  // ✅ Function to highlight matching text
  const highlightMatch = (text, query) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} className="text-blue-400 font-semibold">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const removeText = () => {
    setQuery("");
    setFiltered([]);
  }

  const openMoviePlayer = (id) => {
    navigate(`/Movies/${id}`);
  }


  return (
    <div className="relative flex items-center justify-center h-20 px-5">
      <div className="relative w-full max-w-md">
        {/* Search Input */}
        <div className="flex items-center bg-[#1e1e1e] rounded-lg px-4 py-2 shadow-lg border border-[#2d2d2d] focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/50 transition-all duration-300 z-50">
          <Search className="text-gray-400 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={handleSearch}
            className="bg-transparent focus:outline-none text-white placeholder-gray-400 w-full text-sm"
          />
          {
            query && <X className="text-gray-400 w-5 h-5 ml-2 cursor-pointer active:scale-80 active:transition-transform active:duration-300" onClick={removeText} />
          }
        </div>

        {/* Dropdown Suggestion Box */}
        {filtered.length > 0 && (
          <div className="absolute top-full mt-3 w-full max-h-80 overflow-y-auto bg-[#1f1f1f]/95 backdrop-blur-md rounded-lg shadow-2xl border border-[#2d2d2d] z-50 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent scrollbar-hide::-webkit-scrollbar scrollbar-hide"

            onWheel={(e) => {
              const target = e.currentTarget;
              const atTop = target.scrollTop === 0;
              const atBottom = target.scrollHeight - target.scrollTop === target.clientHeight;

              if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
                e.preventDefault();
              }
            }}
          >

            {filtered.slice(0, 50).map((movie, index) => (
              <div
                key={index}
                className="flex justify-between items-center px-4 py-3 cursor-pointer hover:bg-[#2d2d2d] transition-colors duration-200"
                onClick={() => openMoviePlayer(movie.id)}
              >
                <span className="text-gray-200 text-sm font-medium truncate">
                  {highlightMatch(movie.title, query)}
                </span>
                <img
                  src={movie.backdrop}
                  alt={movie.title}
                  className="w-18 h-10 object-cover rounded-lg shadow-md"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;

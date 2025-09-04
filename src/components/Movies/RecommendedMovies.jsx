import React, { useEffect, useState } from 'react'
import { movieData } from '../../constants/mediaDataset'
import { useNavigate } from 'react-router-dom';

const RecommendedMovies = ({ id }) => {
  const [recommendedMovieArray, setRecommendedMovieArray] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // find the selected movie inside the effect (keeps dependencies simple)
    const selected = movieData.find((m) => m.id === Number(id));
    if (!selected) {
      setRecommendedMovieArray([]);
      return;
    }

    // normalize helper
    const norm = (s) => (typeof s === 'string' ? s.trim().toLowerCase() : '');

    const selGenre = norm(selected.primary_genre);
    const selDirector = norm(selected.director);
    const selCast = Array.isArray(selected.cast)
      ? selected.cast.map((c) => norm(c)).filter(Boolean)
      : [];

    const recMap = new Map(); // use Map to dedupe (key = movie.id)

    movieData.forEach((m) => {
      if (m.id === selected.id) return; // skip the selected movie

      const reasons = [];

      // genre match
      if (selGenre && norm(m.primary_genre) === selGenre) reasons.push('genre');

      // director match
      if (selDirector && norm(m.director) === selDirector) reasons.push('director');

      // cast overlap
      if (selCast.length && Array.isArray(m.cast)) {
        const castLower = m.cast.map((c) => norm(c));
        const hasOverlap = castLower.some((actor) => selCast.includes(actor));
        if (hasOverlap) reasons.push('cast');
      }

      if (reasons.length) {
        // store movie plus reasons
        recMap.set(m.id, { ...m, reasons });
      }
    });

    // convert to array and optionally sort by number of matching reasons (more matches first)
    const combined = Array.from(recMap.values()).sort((a, b) => b.reasons.length - a.reasons.length);

    setRecommendedMovieArray(combined);
  }, [id]);

  return (
    <div className='mt-10 max-md:mx-0 max-md:p-6 max-lg:mx-12 max-xl:mx-[10%] max-2xl:mx-[15%] mx-[15%] bg-[#121212] border border-[#363636] p-5 rounded-xl'>
      <h2 className='text-white text-2xl'>Recommended Movies</h2>

      <div className="grid grid-cols-6 gap-5 mt-4 max-sm:grid-cols-2 max-md:grid-cols-3 max-xl:grid-cols-4 max-2xl:gap-10 max-2xl:grid-cols-5 justify-items-center"> 
        {recommendedMovieArray.length === 0 ? (
          <p className="text-gray-400 mt-3">No recommended movies found.</p>
        ) : (
          recommendedMovieArray.map((m) => (
            <div
              key={m.id}
              className="relative group w-[160px] h-[240px] rounded-xl overflow-hidden shadow-md cursor-pointer max-sm:w-[100px] max-sm:h-[160px] max-md:w-[120px] max-md:h-[180px] max-lg:w-[140px] max-lg:h-[220px] transition-transform active:scale-90 active:duration-300"
              onClick={() => navigate(`/Movies/${m.id}`)}
            >
              {/* Movie Poster */}
              <img
                src={m.poster}
                alt={m.title || 'poster'}
                className="w-full h-full object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90"></div>

              {/* Movie Title + reasons */}
              <div className="absolute bottom-0 p-3 w-full text-start bg-gradient-to-t from-black/50">
                <p className="max-sm:text-[12px] max-md:text-[14px] max-lg:text-[16px] font-semibold text-white truncate">
                  {m.title}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default RecommendedMovies;

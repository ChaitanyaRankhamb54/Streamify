import React, { useEffect, useRef, useState } from 'react'
import { movieData } from '../constants/mediaDataset'
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaExpand, FaCompress } from "react-icons/fa";
import { AiOutlineClockCircle } from 'react-icons/ai';
import ProgressBar from './ProgressBar';

const MoviePlayer = ({ id }) => {
  // find a selected movie by id
  const movie = movieData.find((movie) => movie.id === parseInt(id));
  console.log(movie);


  // check if video is a YouTube link
  const isYouTube = movie?.video?.includes("youtube.com") || movie?.video?.includes("youtu.be");
  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("youtu.be")) {
      return `https://www.youtube-nocookie.com/embed/${url.split("/").pop()}`;
    }
    const match = url.match(/v=([^&]+)/);
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
  };

  return (
    <section className='mt-10 w-full flex items-center justify-center h-[500px]'>
      <div
        className='flex justify-center items-center w-[65%] h-full shadow-neutral-900 shadow-lg border-2 border-neutral-700 rounded-xl relative'
      >
        {isYouTube ? (
          <iframe
            src={getYouTubeEmbedUrl(movie?.video)}
            title={movie?.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className='w-full h-full rounded-xl z-10'
          />
        ) : (
          <video
            ref={videoRef}
            id={`id-${id}`}
            preload="auto"
            poster={movie?.poster || "/default-poster.jpg"}
            src={movie?.video}
            className='video-js flex w-full h-full object-contain rounded-xl z-10'
          />
        )}

      </div>
    </section>
  )
}

export default MoviePlayer

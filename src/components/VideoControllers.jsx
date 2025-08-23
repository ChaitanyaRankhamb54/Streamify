import React from 'react'

const VideoControllers = () => {
  return (
     <div className='absolute bottom-1 left-0 right-0 px-8 py-1 z-10 flex items-center justify-between'>
          <button
            onClick={togglePlay}
            className="p-3 rounded-full bg-transparent hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {isPlay ? (
              <FaPause className="text-white text-lg" />
            ) : (
              <FaPlay className="text-white text-lg" />
            )}
          </button>
          <div className="flex items-center gap-1 text-white bg-neutral-800 px-2 py-1 rounded-lg text-sm">
            <span>
              {formatTime(currentTime)}
            </span>
          </div>
          <ProgressBar
            progress={(currentTime / duration) * 100}
            onChange={(value) => {
              if (videoRef.current) {
                videoRef.current.currentTime = (value / 100) * duration;
              }
            }}
          />
          <div className="flex items-center gap-1 text-white bg-neutral-800 px-2 py-1 rounded-lg text-sm">
              <span>
                {formatTime(duration)}
              </span>
            </div>

          <div className='flex items-center'>
            <button
              onClick={toggleMute}
              className="p-3 rounded-full bg-transparent hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isMute ? (
                <FaVolumeMute className="text-white text-lg" />
              ) : (
                <FaVolumeUp className="text-white text-lg" />
              )}
            </button>
            <button
              onClick={toggleFullScreen}
              className="p-3 rounded-full bg-transparent hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <FaCompress className="text-white text-lg" />
              ) : (
                <FaExpand className="text-white text-lg" />
              )}
            </button>
          </div>
        </div>
  )
}

export default VideoControllers
// src/components/ProgressBar.jsx
import React from "react";
import { MdDragHandle } from "react-icons/md";

const ProgressBar = ({ progress, onChange }) => {

    const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlay, setIsPlay] = useState(false);
  const [isMute, setIsMute] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (!isPlay) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setIsPlay(!isPlay);
  }

  const toggleMute = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !videoRef.current.muted;
    setIsMute(videoRef.current.muted);
  }

  const toggleFullScreen = () => {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      containerRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  }

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // update time + duration
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const setMeta = () => setDuration(video.duration);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", setMeta);

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", setMeta);
    };
  }, []);

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes < 10 ? "0" + minutes : minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
  };

  return (
    <div className="relative w-full mx-4">
      {/* Background bar */}
      <div className="w-full h-2 bg-gray-600 rounded-full relative">
        {/* Filled progress */}
        <div
          className="h-2 bg-red-500 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Range input (handles dragging/seeking) */}
      <input
        type="range"
        min="0"
        max="100"
        value={progress || 0}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer"
      />
    </div>
  );
};

export default ProgressBar;

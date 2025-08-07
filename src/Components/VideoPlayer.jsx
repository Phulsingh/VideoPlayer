import React, { useRef, useState, useEffect } from "react";
import { Volume2 , VolumeOff} from 'lucide-react';

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = isMuted;
      video.play().catch((e) => {
        console.error("Autoplay failed:", e);
      });
    }
  }, [isMuted]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
       <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white text-sm sm:text-base md:text-lg px-4 py-1 rounded-md shadow">
          My Video
        </div>
      <div className="relative w-full max-w-[400px] h-[600px]">
        {/* Video Title - Top Center */}
        {/* Video with click to pause/play */}
        <video
          ref={videoRef}
          className="w-full h-full rounded-lg cursor-pointer object-cover"
          loop
          playsInline
          onClick={togglePlayPause}
        >
          <source src="/AIReel.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Sound Button - Bottom Right Corner */}
        <button
          onClick={toggleMute}
          className="absolute bottom-3 bg-white right-3 bg-opacity-70  p-2 rounded-full shadow-md hover:bg-opacity-90 transition"
        >
          {isMuted ? <VolumeOff /> : <Volume2 />}
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;

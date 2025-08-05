import React, { useRef, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  overlay?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  poster,
  autoPlay = false,
  muted = true,
  loop = false,
  controls = false,
  className = "",
  overlay = false
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setCurrentVideoRef, setVideoPlaying } = useAppStore();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setCurrentVideoRef(video);

    const handlePlay = () => setVideoPlaying(true);
    const handlePause = () => setVideoPlaying(false);
    const handleEnded = () => setVideoPlaying(false);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
    };
  }, [setCurrentVideoRef, setVideoPlaying]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        controls={controls}
        className="w-full h-full object-cover"
        playsInline
      />
      {overlay && (
        <div className="absolute inset-0 video-overlay pointer-events-none" />
      )}
    </div>
  );
};
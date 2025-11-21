
import { useEffect, useRef } from "react";
import { useMusic } from "../contexts/MusicContext"

export const MusicPlayer = () => {
  const {
    currentTrack,
    currentTime,
    formatTime,
    duration,
    setDuration,
    setCurrentTime,
    nexttrack,
    prevtrack,
    isPlaying,
    pause,
    play,
    volume,
    setVolume,
  } = useMusic();

  const audioRef = useRef(null);

  const handleTimeChange = (e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        console.log(error);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      nexttrack();
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("canplay", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("canplay", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [setDuration, setCurrentTime, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
  
    setCurrentTime(0);
    setDuration(0);
  
    // auto-play new track when ready
    const handleCanPlay = () => {
      if (isPlaying) {
        audio.play().catch(err => console.log(err));
      }
    };
  
    audio.addEventListener("canplay", handleCanPlay);
  
    return () => {
      audio.removeEventListener("canplay", handleCanPlay);
    };
  }, [currentTrack]);
  

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;


  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        preload="metadata"
        crossOrigin="anonymous"
      />

      <div className="track-info">
        <h3 className="track-title">{currentTrack.title}</h3>
        <p className="track-artist">{currentTrack.artist}</p>
      </div>

      <div className="progress-container">
        <span className="time">{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime || 0}
          onChange={handleTimeChange}
          className="progress-bar"
          style={{"--progress": `${progressPercentage}%`}}
        />
        <span className="time">{formatTime(duration)}</span>
      </div>

      <div className="controls">
        <button className="control-btn" onClick={prevtrack}>
          ⏮
        </button>
        <button
          className="control-btn play-btn"
          onClick={() => (isPlaying ? pause() : play())}
        >
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button className="control-btn" onClick={nexttrack}>
          ⏭
        </button>
      </div>

      <div className="volume-container">
        <span className="volume-icom">🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          className="volume-bar"
          value={volume}
          onChange={handleVolumeChange}
          // style={{"--volume": `${volume * 100}%`}}
        />
      </div>
    </div>
  );
};

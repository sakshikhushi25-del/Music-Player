import { useContext, useEffect, useRef } from "react";
import { MusicContext } from "../context/MusicContext";
import "./Player.css";

function Player() {
  const {
    songs,
    currentSong,
    currentIndex,
    setCurrentIndex,
    setCurrentSong,
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    duration,
    setDuration,
  } = useContext(MusicContext);

  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [currentSong, isPlaying]);

  const nextSong = () => {
    const nextIndex = (currentIndex + 1) % songs.length;

    setCurrentIndex(nextIndex);
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const previousSong = () => {
    const prevIndex =
      (currentIndex - 1 + songs.length) % songs.length;

    setCurrentIndex(prevIndex);
    setCurrentSong(songs[prevIndex]);
    setIsPlaying(true);
  };

  return (
    <div className="player">
      <h2>Now Playing</h2>
      <img src={currentSong.image} alt={currentSong.title} className="player-image" />
      <h3>{currentSong.title}</h3>
      <p>{currentSong.artist}</p>
      <audio ref={audioRef} src={currentSong.src} />
      <div className="controls">
        <button onClick={previousSong}>
          ⏮️
        </button>

        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? "Pause" : "Play"}
        </button>

        <button onClick={nextSong}>
          ⏭️
        </button>
      </div>
    </div>
  );
}

export default Player;
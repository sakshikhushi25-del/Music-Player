import { useContext } from "react";
import { MusicContext } from "../context/MusicContext";
import "./SongItem.css"

function SongItem({ song, index }) {
  const {
    setCurrentSong,
    setCurrentIndex,
    setIsPlaying,
  } = useContext(MusicContext);

  const {dispatch} = useContext(MusicContext);

  const addFavorite = () => {
    dispatch({
      type: "ADD_FAVORITE",
      payload: song
    })
  }
  const playSong = () => {
    setCurrentSong(song);
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="song-card">
      <img src={song.image} alt={song.title} />
      <div className="song-info">
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
      </div>
      <div className="song-buttons">
        <button onClick={playSong}>
        ▶ Play
      </button>
      <button onClick={addFavorite}>❤️ Favorite</button>
      </div>
    </div>
  );
}
export default SongItem;
import SongList from "../components/SongList";
import Player from "../components/Player";
import { useContext } from "react";
import { MusicContext } from "../context/MusicContext";
import SearchBar from "../components/SearchBar";
import "./Home.css";

function Home() {
    const {favorites} = useContext(MusicContext);
  return (
    <div className="home">
        <h1>🎵 Music Player</h1>
        <SearchBar />
        <h3 className="favorite-count">Favorites : {favorites.length}</h3>
        <SongList />
        <Player />
    </div>
  )
}
export default Home;
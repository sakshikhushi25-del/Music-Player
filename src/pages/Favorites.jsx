import { useContext } from "react";
import { MusicContext } from "../context/MusicContext";

function Favorites() {
    const {favorites} = useContext(MusicContext);
  return (
    <div>
        <h1>❤️ Favorites Songs</h1>
        {favorites.length === 0 ? (
            <p>No favorite songs yet.</p>
        ) : (
            favorites.map((song) => (
                <div key={song.id}>
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                </div>
            ))
        )}
    </div>
  )
}
export default Favorites;
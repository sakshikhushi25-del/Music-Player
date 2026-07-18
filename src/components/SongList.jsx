import songs from "../data/songs";
import SongItem from "./SongItem";
import { useContext, useState } from "react";
import { MusicContext } from "../context/MusicContext";
import useDebounce from "../hooks/useDebounce";
import "./SongList.css"

function SongList() {
  const {songs, search} = useContext(MusicContext);
  const debouncedSearch = useDebounce(search, 500);
  const filteredSongs = songs.filter((song) =>
  song.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
  return (
    <div className="song-list">
      <h2>Song List</h2>

      {filteredSongs.map((song, index) => (
        <SongItem
          key={song.id}
          song={song}
          index={index}
        />
      ))}
    </div>
  );
}

export default SongList;
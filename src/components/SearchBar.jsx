import { useContext, useRef } from "react";
import { MusicContext } from "../context/MusicContext";
import "./SearchBar.css";

function SearchBar() {
    const {setSearch} = useContext(MusicContext);
    const inputRef = useRef();
    const handleSearch = () => {
        setSearch(inputRef.current.value);
    }
  return (
    <div className="search-container">
        <input ref={inputRef} type="text" placeholder="Search song..." onChange={handleSearch} />
    </div>
  )
}
export default SearchBar;
import { createContext, useState } from "react";
import songs from "../data/songs";
import { useReducer } from "react";
import { favoriteReducer, initialState } from "../reducers/favoriteReducer";
import { useEffect } from "react";
import { getUsers } from "../services/api";

export const MusicContext = createContext();
export const MusicProvider = ({children}) => {
    const [currentSong, setCurrentSong] = useState(songs[0]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    // const [currentTime, setCurrentTime] = useState(0);
    // const [duration, setDuration] = useState(0);
    const [favorites, dispatch] = useReducer(favoriteReducer, initialState);
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            const data = await getUsers();
            setUsers(data);
            setLoading(false);
        };

        fetchUsers();
    }, []);
    return (
        <MusicContext.Provider
        value={{
            songs,
            currentSong,
            setCurrentSong,
            currentIndex,
            setCurrentIndex,
            isPlaying,
            setIsPlaying,
            // currentTime,
            // setCurrentTime,
            // duration,
            // setDuration,
            favorites,
            dispatch,
            search,
            setSearch,
            users,
            loading,
        }}>
            {children}
        </MusicContext.Provider>
    )
}
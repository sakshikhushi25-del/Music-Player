import { useContext } from "react";
import { MusicContext } from "../context/MusicContext";

function About() {
    const { users, loading } = useContext(MusicContext);
    if (loading) return <h2>Loading...</h2>
    return (
        <div>
            <h1>API Data</h1>
            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
            {/* <h1>About Music Player</h1>
        <p>This project is built using react.</p>
        <p>It demonstrates Context API,
        useReducer,
        useRef,
        useEffect,
        Routing,
        Custom Hooks,
        and more.</p> */}
        </div>
    )
}
export default About;
import { NavLink } from "react-router-dom";
import "./Navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
        <h2>🎵 Music Player</h2>
        <div className="nav-links">
            <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Home</NavLink>
            <NavLink to="/favorites" className={({isActive}) => isActive ? "active" : ""}>Favorites</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink>
        </div>
    </nav>
  )
}
export default Navbar;
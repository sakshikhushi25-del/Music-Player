import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import SongDetails from "./pages/SongDetails";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/about" element={<About />} />
      <Route path="/song/:id" element={<SongDetails />} />
    </Routes>
    </>
  );
}
export default App;
import { Link } from "react-router"
import { useLocation } from "react-router"



export const Navbar = () => {
    const location = useLocation()
    return (
        <nav className="navbar">
            <div className="text-base sm:text-2xl font-bold">
                <Link className="brand-link" 
                to="/">🎵 Music Player</Link>
            </div>
            <div className="navbar-links">
                <Link 
                to="/" 
                className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                >All Songs
                </Link>
                <Link 
                to="/playlists" 
                className={`nav-link ${location.pathname === "/playlists" ? "active" : ""}`}>Playlists</Link>
            </div>
        </nav>
    )
}
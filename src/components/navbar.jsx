import { Link } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/images/en'three travel.png" alt="en'three travel" />
        <span className="logo-text">en'three travel</span>
      </div>

      <div className="navbar-menu">
        <Link to="/">Home</Link>
        <Link to="/destinasi">Destinasi</Link>
        <Link to="/">Log out</Link>
      </div>
    </nav>
  );
}

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <h2 className="logo">Rentlux</h2>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/fleet">Fleet</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>

        {/* ✅ Partner With Us Link */}
        <li><Link to="/partner" className="partner-link">Partner With Us</Link></li>

        <li className="auth-group">
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/signup" className="signup-btn">Sign Up</Link>
        </li>
      </ul>

      <button className="menu" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
    </nav>
  );
};

export default Navbar;

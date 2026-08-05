import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/aloha-logo.png";

const CALENDLY_URL = "https://calendly.com/mathemagic4kids/30min";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">

      <div className="logo">
        <img src={logo} alt="ALOHA Logo" />
      </div>

      <ul className="nav-links">

        <li>
          <a href="#why">Why ALOHA</a>
        </li>

        <li>
          <a href="#how-it-works">How It Works</a>
        </li>

        <li>
          <a href="#about-ruchi">About Ruchi</a>
        </li>

        <li>
          <a href="#faq">FAQ</a>
        </li>

      </ul>

      <button
       className="primary-btn"
       onClick={() => {
        window.location.href = CALENDLY_URL;
       }}
       >
        Book a Call
       </button>

      <div
       className="menu-icon"
       onClick={() => setMenuOpen(!menuOpen)}
      >
       {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
}

export default Navbar;
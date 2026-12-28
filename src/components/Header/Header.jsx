import { Link, NavLink } from "react-router-dom";
import "./Header.scss";

export default function Header({ menuOpen, onToggleMenu }) {
  return (
    <header className="header">
      <nav className="nav" aria-label="Main">
        <Link className="logo" to="/">
          EB Jewellery
        </Link>

        <div className="navLinks">
          <NavLink to="/catalogue">Catalogue</NavLink>
          <NavLink to="/wholesale">Wholesale</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/clients">Clients</NavLink>
        </div>

        <Link to="/book" className="btn onBlack navBook">
          Book an appointment
        </Link>

        <button
          type="button"
          className="btn onBlack menuButton"
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
          onClick={onToggleMenu}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>
    </header>
  );
}

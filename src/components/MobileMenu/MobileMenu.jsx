import { NavLink } from "react-router-dom";
import "./MobileMenu.scss";

export default function MobileMenu({ open, onClose }) {
  return (
    <nav
      id="mobileMenu"
      className={`mobileMenu${open ? " open" : ""}`}
      aria-label="Phone menu"
    >
      <NavLink to="/catalogue" onClick={onClose}>
        Catalogue
      </NavLink>
      <NavLink to="/wholesale" onClick={onClose}>
        Wholesale
      </NavLink>
      <NavLink to="/about" onClick={onClose}>
        About
      </NavLink>
      <NavLink to="/clients" onClick={onClose}>
        Clients
      </NavLink>
      <NavLink to="/book" onClick={onClose}>
        Book an appointment
      </NavLink>
    </nav>
  );
}

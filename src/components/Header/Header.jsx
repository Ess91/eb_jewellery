import "./Header.scss";

export default function Header({ menuOpen, onToggleMenu }) {
  return (
    <header className="header">
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top">
          EB Jewellery
        </a>

        <div className="navLinks">
          <a href="#catalogue">Catalogue</a>
          <a href="#wholesale">Wholesale</a>
          <a href="#about">About</a>
          <a href="#clients">Clients</a>
        </div>

        <a href="#booking" className="btn onBlack navBook">
          Book an appointment
        </a>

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

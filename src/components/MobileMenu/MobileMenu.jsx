import "./MobileMenu.scss"; // keep your own import line if your file name is different

export default function MobileMenu({ open, onClose }) {
  return (
    <nav
      id="mobileMenu"
      className={`mobileMenu${open ? " open" : ""}`}
      aria-label="Phone menu"
    >
      <a href="#catalogue" onClick={onClose}>
        Catalogue
      </a>
      <a href="#wholesale" onClick={onClose}>
        Wholesale
      </a>
      <a href="#about" onClick={onClose}>
        About
      </a>
      <a href="#clients" onClick={onClose}>
        Clients
      </a>
      <a href="#booking" onClick={onClose}>
        Book an appointment
      </a>
    </nav>
  );
}

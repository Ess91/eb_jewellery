import { Link } from "react-router-dom";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="footerTop">
        <div>
          <p className="footerLogo">EB Jewellery</p>
          <p className="footerIntro">
            Private studio in Mayfair, London. By appointment only.
          </p>
        </div>

        <nav className="footerLinks" aria-label="Footer">
          <Link to="/catalogue">Catalogue</Link>
          <Link to="/wholesale">Wholesale</Link>
          <Link to="/about">About</Link>
          <Link to="/clients">Clients</Link>
          {/* swap these three for your real addresses before launch */}
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://www.tiktok.com/">TikTok</a>
          <a href="https://www.whatsapp.com/">WhatsApp</a>
        </nav>
      </div>

      <p className="footerCredit">
        © {new Date().getFullYear()} EB Jewellery. Concept project designed and
        built by{" "}
        <a href="https://www.estherboateng.co.uk" target="_blank" rel="noreferrer">
          Esther Boateng
        </a>
        .
      </p>
    </footer>
  );
}

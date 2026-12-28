import { Link } from "react-router-dom";
import "./Hero.scss";
import heroWatch from "../../assets/images/hero-datejust.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <img
        className="heroImg"
        src={heroWatch}
        alt="Steel watch with a green diamond-set dial"
      />
      <div className="heroInner">
        <h1>Heavy chains and watches at trade prices</h1>
        <p className="lede">
          We source pre-owned luxury watches, chains and diamonds, then show
          them to you in person. By appointment only.
        </p>
        <div className="heroActions">
          <Link to="/book" className="btn onBlack">
            Book an appointment
          </Link>
          <Link to="/catalogue" className="btn ghostOnBlack">
            See the catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}

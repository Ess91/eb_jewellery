import { Link } from "react-router-dom";
import "./ShopWindow.scss";
import silverChains from "../../assets/images/silver-cuban-chains.jpg";

export default function ShopWindow() {
  return (
    <section className="shopWindow">
      <div className="shopWindowPhoto">
        <img
          src={silverChains}
          alt="Heavy silver Cuban chains side by side"
          loading="lazy"
        />
      </div>
      <div className="shopWindowText">
        <h2>You&apos;re not paying for a shop window</h2>
        <p>
          Retail prices carry rent, staff and display costs. We have none of
          those, so you pay closer to trade price for the same piece.
        </p>
        <Link to="/wholesale">How our prices work</Link>
      </div>
    </section>
  );
}

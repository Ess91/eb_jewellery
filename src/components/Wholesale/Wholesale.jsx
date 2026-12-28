import { Link } from "react-router-dom";
import "./Wholesale.scss";
import daytona from "../../assets/images/steel-daytona.jpg";
import milgaussBox from "../../assets/images/milgauss-in-box.jpg";

export default function Wholesale() {
  return (
    <>
      <section className="tradeHero">
        <div className="tradeCopy tradeHeroCopy">
          <h1>Trade prices, not retail</h1>
          <p>
            Tell us the watch, chain or stone you want and we&apos;ll send you a
            price. There&apos;s no shop mark-up to add on.
          </p>
          <Link to="/book" className="btn">
            Ask for a price
          </Link>
        </div>
        <div className="tradePhoto">
          <img src={daytona} alt="Steel Rolex Daytona with a black dial" />
        </div>
      </section>

      <section className="buyerGets">
        <h2>What every buyer gets</h2>
        <ul>
          <li>An independent valuation</li>
          <li>Fully insured</li>
          <li>Viewings in person, by appointment</li>
          <li>Discreet delivery across the UK and internationally</li>
        </ul>
      </section>

      <section className="tradeIn">
        <div className="tradePhoto">
          <img
            src={milgaussBox}
            alt="Steel Rolex Milgauss in its box with the booklet"
            loading="lazy"
          />
        </div>
        <div className="tradeCopy">
          <h2>Trade in what you have</h2>
          <p>
            We take watches and jewellery in part-exchange. Send us photos and
            any paperwork, and we&apos;ll give you a price towards your next
            piece.
          </p>
          <Link to="/book">Tell us what you have</Link>
        </div>
      </section>

      <section className="buyingStock">
        <div className="buyingStockIntro">
          <h2>Buying stock for your shop?</h2>
          <p>We also supply jewellers who need pieces for their own clients.</p>
          <Link to="/book">Talk to us about stock</Link>
        </div>
        <div>
          <p>When you get in touch, tell us:</p>
          <ul>
            <li>The reference or type of piece</li>
            <li>How many you need</li>
            <li>When you need them by</li>
          </ul>
        </div>
      </section>
    </>
  );
}

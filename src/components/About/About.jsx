import { Link } from "react-router-dom";
import "./About.scss";
import HowItWorks from "../HowItWorks/HowItWorks";
import gmtMaster from "../../assets/images/gmt-master-black-blue.jpg";
import airKing from "../../assets/images/air-king-dial.jpg";

export default function About() {
  return (
    <>
      <section className="aboutHero">
        <div className="aboutPhoto">
          <img
            className="colourOnHover"
            src={gmtMaster}
            alt="Steel Rolex GMT-Master II with a black and blue bezel"
          />
        </div>
        <div className="aboutText">
          <h1>We supplied jewellers first</h1>
          <p>
            For more than two decades, other shops have come to us to find
            pieces for their customers. Private buyers can now use the same
            network.
          </p>
          <p>
            It means we know what a watch or chain should cost, and when to walk
            away from one.
          </p>
          <Link to="/book">Book a viewing</Link>
        </div>
      </section>

      <HowItWorks />

      <section className="aboutChecked">
        <div className="aboutText aboutCheckedText">
          <h2>Checked before you see it</h2>
          <p>
            We go over the condition closely and point out any wear. The
            valuation comes from someone outside the business, and you can read
            it before you say yes.
          </p>
          <Link to="/clients">What clients say</Link>
        </div>
        <div className="aboutPhoto">
          <img src={airKing} alt="Close-up of a silver watch dial" loading="lazy" />
        </div>
      </section>
    </>
  );
}

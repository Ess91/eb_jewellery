import { Link } from "react-router-dom";
import "./FeaturedPieces.scss";
import cubanChain from "../../assets/images/diamond-cuban-chain.jpg";
import submarinerSet from "../../assets/images/submariner-set.jpg";
import ropeChain from "../../assets/images/silver-rope-chain.jpg";

const PIECES = [
  {
    sku: "EB-011",
    name: "Diamond Cuban chain",
    src: cubanChain,
    alt: "Diamond-set Cuban link chain",
  },
  {
    sku: "EB-027",
    name: "Submariner set",
    src: submarinerSet,
    alt: "Three steel dive watches in their box",
    colourOnHover: true,
  },
  {
    sku: "EB-032",
    name: "Silver rope chain",
    src: ropeChain,
    alt: "Silver rope chain",
  },
];

export default function FeaturedPieces() {
  return (
    <section className="featured">
      <div className="featuredHead">
        <h2>In the catalogue this week</h2>
        <Link to="/catalogue">See all pieces</Link>
      </div>

      <div className="featuredGrid">
        {PIECES.map((piece) => (
          <Link
            className="featuredCard"
            to={`/book?piece=${piece.sku}`}
            key={piece.sku}
          >
            <span className="featuredPhoto">
              <img
                className={piece.colourOnHover ? "colourOnHover" : undefined}
                src={piece.src}
                alt={piece.alt}
                loading="lazy"
              />
            </span>
            <span className="featuredInfo">
              <span className="featuredName">{piece.name}</span>
              <span className="featuredAsk">Ask about {piece.sku}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

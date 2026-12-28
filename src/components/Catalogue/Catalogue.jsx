import { useState } from "react";
import { Link } from "react-router-dom";
import "./Catalogue.scss";
import { PIECES } from "../../data/catalogue";

const FILTERS = ["All", "Watches", "Chains", "Bracelets", "Rings"];

export default function Catalogue() {
  const [filter, setFilter] = useState("All");
  const pieces =
    filter === "All" ? PIECES : PIECES.filter((piece) => piece.type === filter);

  return (
    <section className="catalogue">
      <div className="catalogueHead">
        <div className="catalogueIntro">
          <h1>Catalogue</h1>
          <p>
            A sample of what we have. The full catalogue isn&apos;t public: it
            changes every week and goes to clients who request it.
          </p>
        </div>

        <div
          className="catalogueFilters"
          role="group"
          aria-label="Filter pieces"
        >
          {FILTERS.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className={`catGrid${filter === "All" ? " showAll" : ""}`}>
        {pieces.map((piece) => (
          <Link
            className="catCard"
            to={`/book?piece=${piece.sku}`}
            key={piece.sku}
          >
            <span className="catPhoto">
              <img
                className={piece.colourOnHover ? "colourOnHover" : undefined}
                src={piece.src}
                alt={piece.alt}
                style={{ objectPosition: piece.position }}
              />
            </span>
            <span className="catInfo">
              <span className="catName">{piece.name}</span>
              <span className="catAsk">Ask about {piece.sku}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

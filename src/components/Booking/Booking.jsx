import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Booking.scss";
import { PIECES } from "../../data/catalogue";

const OPTIONS = [
  "Chain or necklace",
  "Watch",
  "Ring or engagement",
  "Bracelet",
  "Bespoke piece",
  "The full catalogue",
  "Not sure yet",
];

// matches the types in data/catalogue.js to the options above
const OPTION_FOR_TYPE = {
  Chains: "Chain or necklace",
  Watches: "Watch",
  Rings: "Ring or engagement",
  Bracelets: "Bracelet",
};

export default function Booking() {
  const [params] = useSearchParams();
  const [refNumber, setRefNumber] = useState("");

  // "Ask about EB-027" opens /book?piece=EB-027, so fill in what we know
  const piece = PIECES.find((p) => p.sku === params.get("piece"));
  const wantsCatalogue = params.get("want") === "catalogue";

  let firstOption = "Chain or necklace";
  if (piece) firstOption = OPTION_FOR_TYPE[piece.type];
  if (wantsCatalogue) firstOption = "The full catalogue";

  const firstNote = piece
    ? `I'd like to know more about the ${piece.name} (${piece.sku}).`
    : "";

  // demo only: this shows a thank-you message but doesn't send anything
  const handleSubmit = (e) => {
    e.preventDefault();
    setRefNumber("EB-" + Math.floor(100000 + Math.random() * 900000));
  };

  return (
    <section className="booking">
      <div className="bookingInfo">
        <h1>Tell us what you&apos;re after</h1>
        <p>
          Send a few details and we&apos;ll reply within 4 hours, 7 days a week,
          to arrange a time.
        </p>
        <dl>
          <div>
            <dt>Where</dt>
            <dd>Private studio in Mayfair, or your location by arrangement</dd>
          </div>
          <div>
            <dt>Your details</dt>
            <dd>Never shared, and never added to a mailing list</dd>
          </div>
        </dl>
      </div>

      <div className="bookingForm">
        {refNumber ? (
          <div className="bookingDone" role="status">
            <h2>Thanks, we&apos;ve got it</h2>
            <p>Your reference is {refNumber}.</p>
            <p>This is a concept site, so nothing has actually been sent.</p>
            <button type="button" className="btn" onClick={() => setRefNumber("")}>
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="07..."
                required
              />
            </div>
            <div className="field fullWidth">
              <label htmlFor="interest">What are you after?</label>
              <select id="interest" name="interest" defaultValue={firstOption}>
                {OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="date">Preferred date</label>
              <input id="date" name="date" type="date" />
            </div>
            <div className="field">
              <label htmlFor="time">Preferred time</label>
              <select id="time" name="time">
                <option>Morning (10–12)</option>
                <option>Afternoon (1–4)</option>
                <option>Evening (5–8)</option>
              </select>
            </div>
            <div className="field fullWidth">
              <label htmlFor="notes">Anything else?</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                defaultValue={firstNote}
                placeholder="A reference number, your budget or the occasion"
              />
            </div>
            <button type="submit" className="btn onBlack fullWidth">
              Request an appointment
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

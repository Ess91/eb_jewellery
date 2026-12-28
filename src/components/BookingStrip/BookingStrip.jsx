import { Link } from "react-router-dom";
import "./BookingStrip.scss";

export default function BookingStrip({
  title = "Got a piece in mind?",
  text = "Send us the details and we'll find out what's available.",
  button = "Book an appointment",
  to = "/book",
}) {
  return (
    <section className="bookingStrip">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link to={to} className="btn">
        {button}
      </Link>
    </section>
  );
}

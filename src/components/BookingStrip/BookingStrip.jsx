import "./BookingStrip.scss";

export default function BookingStrip() {
  return (
    <section className="bookingStrip">
      <div>
        <h2>Got a piece in mind?</h2>
        <p>Send us the details and we&apos;ll find out what&apos;s available.</p>
      </div>
      <a href="#booking" className="btn">
        Book an appointment
      </a>
    </section>
  );
}

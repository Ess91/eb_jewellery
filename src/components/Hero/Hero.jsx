import "./Hero.scss"; // keep your own import line if your file name is different

export default function Hero({ heroSectionRef }) {
  return (
    <section className="hero" id="top" ref={heroSectionRef}>
      <img
        className="heroImg"
        src="../src/assets/images/hero-datejust.jpg"
        alt="Steel watch with a green diamond-set dial"
      />
      <div className="heroInner">
        <h1>Heavy chains and watches at trade prices</h1>
        <p className="lede">
          We source pre-owned luxury watches, chains and diamonds, then show
          them to you in person. By appointment only.
        </p>
        <div className="heroActions">
          <a href="#booking" className="btn onBlack">
            Book an appointment
          </a>
          <a href="#catalogue" className="btn ghostOnBlack">
            See the catalogue
          </a>
        </div>
      </div>
    </section>
  );
}

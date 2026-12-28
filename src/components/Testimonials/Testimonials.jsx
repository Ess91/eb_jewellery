import "./Testimonials.scss";
import omega from "../../assets/images/omega-constellation.jpg";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonialsPhoto">
        <img src={omega} alt="Steel Omega Constellation with a blue-green dial" />
      </div>

      <div className="testimonialsText">
        <h1>What our clients say</h1>
        <p className="testimonialsIntro">
          We sell to private buyers, and to jewellers who need stock.
        </p>

        <blockquote className="mainQuote">
          <p>
            &ldquo;I wanted an anniversary ring without anyone at home finding
            out. They called me at work, showed me two, and I bought the second
            one.&rdquo;
          </p>
          <cite>Priya, Birmingham</cite>
        </blockquote>

        <div className="smallQuotes">
          <blockquote>
            <p>
              &ldquo;I&apos;d been hunting for one particular steel sports watch
              for months. EB found it in four days, and the price was well below
              what dealers were quoting.&rdquo;
            </p>
            <cite>James, London</cite>
          </blockquote>
          <blockquote>
            <p>
              &ldquo;We buy stock through EB for our own clients. If a watch has
              a scratch or a swapped part, they tell us before we pay.&rdquo;
            </p>
            <cite>Independent jeweller, Manchester</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

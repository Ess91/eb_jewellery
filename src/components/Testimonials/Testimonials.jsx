import "./Testimonials.scss";
import omega from "../../assets/images/omega-constellation.jpg";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonialsPhoto">
        <img src={omega} alt="Steel Omega Constellation with a blue-green dial" />
      </div>

      <div className="testimonialsText">
        <h1>Collectors, jewellers and the trade</h1>
        <p className="testimonialsIntro">
          Private buyers marking a moment, collectors adding to a set, and
          jewellers sourcing stock.
        </p>

        <blockquote className="mainQuote">
          <p>
            &ldquo;I&apos;d been hunting for one particular steel sports watch
            for months. EB found it in four days, sent the valuation before
            I&apos;d even asked, and the price was well below what dealers were
            quoting.&rdquo;
          </p>
          <cite>James, London</cite>
        </blockquote>

        <div className="smallQuotes">
          <blockquote>
            <p>
              &ldquo;I wanted an anniversary ring without anyone at home finding
              out. One private appointment, two beautiful options, and complete
              discretion from start to finish.&rdquo;
            </p>
            <cite>Priya, Birmingham</cite>
          </blockquote>
          <blockquote>
            <p>
              &ldquo;We source stock through EB for our own clients. Fair trade
              pricing, honest descriptions, and they always flag any wear before
              we commit.&rdquo;
            </p>
            <cite>Independent jeweller, Manchester</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

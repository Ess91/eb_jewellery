import "./ClientQuote.scss";
import royalOak from "../../assets/images/royal-oak-offshore.jpg";

export default function ClientQuote() {
  return (
    <section className="clientQuote">
      <div className="clientQuotePhoto">
        <img
          src={royalOak}
          alt="Steel Royal Oak Offshore chronograph"
          loading="lazy"
        />
      </div>
      <div className="clientQuoteText">
        <h2>From a client</h2>
        <blockquote>
          <p>
            &ldquo;I&apos;d been hunting for one particular steel sports watch
            for months. EB found it in four days, sent the valuation before
            I&apos;d even asked, and the price was well below what dealers were
            quoting.&rdquo;
          </p>
          <cite>James, London</cite>
        </blockquote>
        <a href="#clients">More from our clients</a>
      </div>
    </section>
  );
}

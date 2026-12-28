import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./TradeStory.scss";
import zenithVideo from "../../assets/videos/zenith-watch.mp4";
import zenithPoster from "../../assets/images/zenith-watch-poster.jpg";

export default function TradeStory() {
  const videoRef = useRef(null);

  // stay on the still picture for visitors who have motion turned off
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }, []);

  return (
    <section className="tradeStory">
      <div className="tradeStoryVideo">
        <video
          ref={videoRef}
          src={zenithVideo}
          poster={zenithPoster}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Close-up of a chronograph watch running"
        />
      </div>
      <div className="tradeStoryText">
        <h2>Over 20 years in the trade</h2>
        <p>
          We started out sourcing and selling watches, chains and diamonds to
          jewellers and collectors. Now you get the same access.
        </p>
        <p>
          Every piece is inspected, cleaned and independently valued before it
          reaches you, and you see the paperwork before you decide.
        </p>
        <Link to="/about">About us</Link>
      </div>
    </section>
  );
}

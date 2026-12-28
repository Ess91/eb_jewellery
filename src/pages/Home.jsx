import Hero from "../components/Hero/Hero";
import FeaturedPieces from "../components/FeaturedPieces/FeaturedPieces";
import ShopWindow from "../components/ShopWindow/ShopWindow";
import TradeStory from "../components/TradeStory/TradeStory";
import ClientQuote from "../components/ClientQuote/ClientQuote";
import BookingStrip from "../components/BookingStrip/BookingStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPieces />
      <ShopWindow />
      <TradeStory />
      <ClientQuote />
      <BookingStrip />
    </>
  );
}

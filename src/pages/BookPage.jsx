import { useLocation } from "react-router-dom";
import Booking from "../components/Booking/Booking";

export default function BookPage() {
  const { search } = useLocation();

  // the key starts a fresh form when you arrive from a different piece
  return <Booking key={search} />;
}

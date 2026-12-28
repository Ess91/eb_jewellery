import { useState } from "react";
import Booking from "../components/Booking/Booking";

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setRefNumber("Reference EB-" + Math.floor(100000 + Math.random() * 900000));
    setSubmitted(true);
  };

  return (
    <Booking
      submitted={submitted}
      refNumber={refNumber}
      onSubmit={handleBookingSubmit}
    />
  );
}

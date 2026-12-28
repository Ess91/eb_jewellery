import Catalogue from "../components/Catalogue/Catalogue";
import BookingStrip from "../components/BookingStrip/BookingStrip";

export default function CataloguePage() {
  return (
    <>
      <Catalogue />
      <BookingStrip
        title="After something you can't see here?"
        text="Give us a reference or describe the piece, and we'll look for it."
        button="Request the full catalogue"
        to="/book?want=catalogue"
      />
    </>
  );
}

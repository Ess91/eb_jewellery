import cubanChain from "../assets/images/diamond-cuban-chain.jpg";
import royalOak from "../assets/images/royal-oak-offshore.jpg";
import ropeChain from "../assets/images/silver-rope-chain.jpg";
import gmtMaster from "../assets/images/gmt-master-blue-red.jpg";
import cubanBracelet from "../assets/images/silver-cuban-bracelet.jpg";
import submarinerSet from "../assets/images/submariner-set.jpg";
import signetRing from "../assets/images/diamond-signet-ring.jpg";
import airKing from "../assets/images/air-king-dial.jpg";
import zenith from "../assets/images/zenith-watch-poster.jpg";

// The first piece is shown large. "position" moves the photo inside its card.
// "colourOnHover" keeps a photo black and white until you hover over it.
export const PIECES = [
  {
    sku: "EB-011",
    type: "Chains",
    name: "Diamond Cuban chain",
    alt: "Diamond-set Cuban link chain",
    src: cubanChain,
  },
  {
    sku: "EB-018",
    type: "Watches",
    name: "Royal Oak Offshore",
    alt: "Steel Royal Oak Offshore chronograph",
    src: royalOak,
    position: "36% center",
    colourOnHover: true,
  },
  {
    sku: "EB-032",
    type: "Chains",
    name: "Silver rope chain",
    alt: "Polished silver rope chain",
    src: ropeChain,
  },
  {
    sku: "EB-021",
    type: "Watches",
    name: "GMT-Master II, blue and red",
    alt: "Steel Rolex GMT-Master II with a blue and red bezel",
    src: gmtMaster,
    colourOnHover: true,
  },
  {
    sku: "EB-035",
    type: "Bracelets",
    name: "Silver Cuban bracelet",
    alt: "Heavy silver Cuban link bracelet",
    src: cubanBracelet,
  },
  {
    sku: "EB-027",
    type: "Watches",
    name: "Submariner set",
    alt: "Three steel dive watches in their box",
    src: submarinerSet,
    colourOnHover: true,
  },
  {
    sku: "EB-040",
    type: "Rings",
    name: "Diamond signet ring",
    alt: "Square signet ring set with diamonds",
    src: signetRing,
  },
  {
    sku: "EB-004",
    type: "Watches",
    name: "Air-King",
    alt: "Close-up of a silver Air-King dial",
    src: airKing,
    position: "70% center",
  },
  {
    sku: "EB-044",
    type: "Watches",
    name: "Zenith open-heart chronograph",
    alt: "Zenith chronograph with an open dial",
    src: zenith,
    position: "45% center",
    colourOnHover: true,
  },
];

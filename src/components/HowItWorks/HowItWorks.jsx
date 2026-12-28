import "./HowItWorks.scss";

const STEPS = [
  {
    title: "Send us what you want",
    text: "The piece, your budget and when you need it, by WhatsApp or the booking form.",
  },
  {
    title: "We search the trade",
    text: "We go through our network and come back with options, photos and prices.",
  },
  {
    title: "You see it, then decide",
    text: "At our private studio in Mayfair, or somewhere that suits you. There's no obligation to buy.",
  },
];

export default function HowItWorks() {
  return (
    <section className="howItWorks" id="how">
      <h2>How it works</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

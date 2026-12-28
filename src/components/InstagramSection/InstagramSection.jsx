import "./InstagramSection.scss";

export default function InstagramSection() {
  return (
    <section className="instagramStrip">
      <h2>#ebjewellery</h2>
      <p>
        Wearing something from us? Tag @ebjewellery. We only repost with your
        permission, and never with your name unless you want it.
      </p>
      {/* swap this for your real Instagram address before launch */}
      <a href="https://www.instagram.com/" className="btn">
        Follow on Instagram
      </a>
    </section>
  );
}

import { heroBanners } from "../data";
export default function HeroBanner() {
  const { title, description, btnText, btnLink } = heroBanners;
  return (
    <section className="hero" id="home">
      <div className="hero-banner">
        <h1>{title}</h1>
        <p>{description}</p>
        <a href={btnLink} className="btn hero-btn">
          {btnText}
        </a>
      </div>
    </section>
  );
}

import Images from "../images/about.jpeg";
import TitleBanner from "./TitleBanner";
import { aboutDetails } from "../data";
function About() {
  const { title, description, btnText, btnLink } = aboutDetails;
  return (
    <section className="section" id="about">
      <TitleBanner title="about" subtitle="us" />

      <div className="section-center about-center">
        <div className="about-img">
          <img src={Images} className="about-photo" alt="awesome beach" />
        </div>
        <article className="about-info">
          <h3>{title}</h3>
          <p>{description}</p>
          <p>{description}</p>
          <a href={btnLink} className="btn">
            {btnText}
          </a>
        </article>
      </div>
    </section>
  );
}

export default About;

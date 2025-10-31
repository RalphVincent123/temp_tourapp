import TitleBanner from "./TitleBanner";
import { tours } from "../data";

export default function SectionBanner() {
  return (
    <section className="section" id="tours">
      <TitleBanner title="featured" subtitle="tours" />
      <div className="section-center featured-center">
        {tours.map((tour) => {
          const {
            id,
            imageUrl,
            imageTitle,
            date,
            title,
            description,
            icon,
            location,
            duration,
            price,
          } = tour;
          return (
            <article key={id} className="tour-card">
              <div className="tour-img-container">
                <img src={imageUrl} className="tour-img" alt={imageTitle} />
                <p className="tour-date">{date}</p>
              </div>
              <div className="tour-info">
                <div className="tour-title">
                  <h4>{title}</h4>
                </div>
                <p>{description}</p>
                <div className="tour-footer">
                  <p>
                    <span>
                      <i className={icon}></i>
                    </span>
                    {location}
                  </p>
                  <p>{duration}</p>
                  <p>{price}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

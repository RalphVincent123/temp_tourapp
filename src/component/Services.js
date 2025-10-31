import React from "react";
import TitleBanner from "./TitleBanner";
import { services } from "../data";

export default function Services() {
  return (
    <section className="section services" id="services">
      <TitleBanner title="our" subtitle="services" />
      <div className="section-center services-center">
        {services.map((service) => {
          const { id, icon, title, description } = service;
          return (
            <article key={id} className="service">
              <span className="service-icon">
                <i className={icon}></i>
              </span>
              <div className="service-info">
                <h4 className="service-title">{title}</h4>
                <p className="service-text">{description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

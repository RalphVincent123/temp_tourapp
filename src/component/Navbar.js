import React from "react";
import logo from "../images/logo.svg";
import { pageLinks } from "../data";
import { socialLinks } from "../data";
import PageLinks from "./PageLinks";
import SocialLinks from "./SocialLinks";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <img src={logo} className="nav-logo" alt="backroads" />
          <button type="button" className="nav-toggle" id="nav-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>
        <ul className="nav-links" id="nav-links">
          {pageLinks.map((link) => {
            return <PageLinks key={link.id} links={link} itemName="nav-link" />;
          })}
        </ul>

        <ul className="nav-icons">
          {socialLinks.map((socials) => {
            return (
              <SocialLinks
                key={socials.id}
                link={socials}
                itemClass="nav-icon"
              />
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

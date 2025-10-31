import { pageLinks, socialLinks } from "../data";
import PageLinks from "./PageLinks";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="section footer">
      <ul className="footer-links">
        {pageLinks.map((links) => {
          return (
            <PageLinks key={links.id} links={links} itemName="footer-link" />
          );
        })}
      </ul>
      <ul className="footer-icons">
        {socialLinks.map((socials) => {
          return (
            <SocialLinks
              key={socials.id}
              link={socials}
              itemClass="footer-icon"
            />
          );
        })}
      </ul>
      <p className="copyright">
        copyright &copy; Backroads travel tours company
        <span id="date"></span> all rights reserved
      </p>
    </footer>
  );
}

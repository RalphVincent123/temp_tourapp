import React from "react";

function SocialLinks({ key, link, itemClass }) {
  const { href, icon } = link;
  return (
    <li key={key}>
      <a href={href} target="_blank" className={itemClass}>
        <i className={icon}></i>
      </a>
    </li>
  );
}

export default SocialLinks;

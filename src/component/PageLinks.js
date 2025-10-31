import React from "react";

function PageLinks({ key, links: { href, text }, itemName }) {
  return (
    <li key={key}>
      <a href={href} className={itemName}>
        {text}
      </a>
    </li>
  );
}

export default PageLinks;

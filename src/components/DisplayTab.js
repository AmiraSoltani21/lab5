import React, { useState } from 'react';

function DisplayTab({ initialTab }) {
  const [tab, setTab] = useState(initialTab || []);

  const handleRemove = (index) => {
    const newTab = tab.filter((_, i) => i !== index);
    setTab(newTab);
  };

  return (
    <ul className="styled-list">
      {tab.map((item, index) => (
        <li
          key={index}
          className="styled-item"
          onClick={() => handleRemove(index)}
        >
          <span className="item-index">Element {index + 1} is:</span>
          <span className="item-text">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default DisplayTab;

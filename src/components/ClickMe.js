import React, { useState } from "react";

export default function ClickMe() {
  const [clicked, setClicked] = useState(false);

  return (
    <div>
      <button className="btn" onClick={() => setClicked(true)}>ClickMe</button>
      {clicked && <p>Clicked</p>}
    </div>
  );
}

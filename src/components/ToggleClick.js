import React, { useState } from "react";

export default function ToggleClick() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button className="btn" onClick={() => setCount(count + 1)}>Toggle</button>
      <p>{count % 2 === 1 ? "Clicked" : "Not Clicked"}</p>
    </div>
  );
}

import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button className="btn" onClick={() => setCount(count + 1)}>Inc</button>
      <button className="btn" onClick={() => setCount(count - 1)}>Dec</button>
    </div>
  );
}

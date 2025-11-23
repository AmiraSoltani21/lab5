import React, { useState } from "react";

export default function AddDivs() {
  const [width, setW] = useState("");
  const [height, setH] = useState("");
  const [boxes, setBoxes] = useState([]);

  const submit = (e) => {
    e.preventDefault();
    setBoxes([...boxes, { width, height }]);
    setW(""); setH("");
  };

  return (
    <div>
      <form onSubmit={submit}>
        <input placeholder="Width" value={width} onChange={e => setW(e.target.value)} />
        <input placeholder="Height" value={height} onChange={e => setH(e.target.value)} />
        <button className="btn">Add</button>
      </form>

      {boxes.map((b, i) => (
        <div
          key={i}
          className="dynamic-box"
          style={{
            width: b.width + "px",
            height: b.height + "px",
            marginTop: "10px"
          }}
        />
      ))}
    </div>
  );
}

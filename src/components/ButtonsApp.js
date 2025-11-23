import React, { useState } from "react";

export default function ButtonsApp() {
  const [msg, setMsg] = useState("");

  return (
    <div>
      <button className="btn" onClick={() => setMsg("Button #1 was clicked")}>Button1</button>
      <button className="btn" onClick={() => setMsg("Button #2 was clicked")}>Button2</button>
      <button className="btn" onClick={() => setMsg("Button #3 was clicked")}>Button3</button>
      <p>{msg}</p>
    </div>
  );
}

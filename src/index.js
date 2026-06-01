import React from "react";
import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<h1>hello world</h1>);

const tick = () => {
  const elem = (
    <div>
      <h1>سلام دوستان من</h1>
      <h2>it is {new Date().toLocaleTimeString()}</h2>
    </div>
  );
  root.render(elem);
};
setInterval(() => {
  tick();
}, 1000);

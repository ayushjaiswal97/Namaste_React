import React from "react";
import ReactDOM from "react-dom/client";

// JSX  (transpiled before it reaches the JS) - Parcel -babel

// JSX => Babel transpiles it to React.createElement = ReactElement-JS Object = HTML element(render)

const jsxHeading = (
    <h1 id="heading">
    Namaste React using JSX
    </h1>
  );

console.log(jsxHeading);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeading);

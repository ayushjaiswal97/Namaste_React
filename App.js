import React from "react";
import ReactDOM from "react-dom/client";

//  React.createElement = ReactElement-JS Object = HTML element(render)
const heading = React.createElement(
  "h1",
  {id:"heading"},
  "Namaste React 🚀"
);

console.log(heading); // object

// JSX - is not HTML in JS (HTML like syntax or XML like synatx)
// JSX  (transpiled before it reaches the JS) - Parcel -babel
// JSX => React.createElement = ReactElement-JS Object = HTML element(render)

const jsxHeading = <h1 id="heading">Namaste React using JSX</h1>;

console.log(jsxHeading)

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeading);
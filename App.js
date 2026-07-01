import React from "react";
import ReactDOM from "react-dom/client";

const heading = React.createElement(
  "h1",
  {id:"heading"},
  "Namaste React 🚀"
);

console.log(heading); // object

// JSX - is not HTML in JS (HTML like syntax or XML like synatx)

const jsxHeading = <h1>Namaste React using JSX</h1>;

console.log(jsxHeading)

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(jsxHeading);
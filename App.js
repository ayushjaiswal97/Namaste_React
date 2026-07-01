import React from "react";
import ReactDOM from "react-dom/client";

// React element
const heading = (
    <h1 id="heading">
    Namaste React using JSX
    </h1>
  );

  // React component
  // Class based component
  // Functional based components

  // Functional based component

  const Header = () => {
    return <h1 id="heading">Namaste React Functional component</h1>
  };
  

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);

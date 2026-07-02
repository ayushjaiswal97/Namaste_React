import React from "react";
import ReactDOM from "react-dom/client";

  // React component
  // Class based component
  // Functional based components

  // Functional based component

  const Header = () => {
    return <h1 className="heading">Namaste React Functional component</h1>
  };

  const Header2 = () => (
    <h1 className="">Namaste from Functional component🚀</h1>
  )
  

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Header2/>);

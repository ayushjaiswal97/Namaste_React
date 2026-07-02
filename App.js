import React from "react";
import ReactDOM from "react-dom/client";

function Title() {
  return(
    <h1 className="heading" tabIndex="5">
      This is Title component
    </h1>
    )
}

// Component Composition
const HeadingComponent = () => (
  <div id="container">
    <Title/>
    <h1>Namaste React Functional component</h1>
  </div>
)

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent/>);

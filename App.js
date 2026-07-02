import React from "react";
import ReactDOM from "react-dom/client";

const Title = () => (
    <h1 className="heading" tabIndex="5">
      This is a Title component.
    </h1>
)

const HeadingComponent = () => (
  <div id="container">
    {/* <Title></Title>  same as a <Title/> */}
    <Title></Title>
    <Title />
    {Title()}
    <h1>Namaste React Functional component</h1>
  </div>
)

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent/>);

import React from "react";
import ReactDOM from "react-dom/client";

const Title = () => (
  <h1 className="heading" tabIndex="5">
    This is a Title component.
  </h1>
);

/**
 * Food ordering Application
 *
 * Header
 * -Logo
 * -nav Items
 * Body
 * - Serach
 * - Serach btn
 * - Restaurant Container
 * - Restaurant card
 * Footer
 * Copy Right
 * - Links (social media)
 * - Address
 * - Contact
 *
 */

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          src="https://s3.amazonaws.com/logosnap/logos/2026/Jul/small-7032-6a4656260b220.png"
          alt=""
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};


const RestaurantCard = ({resName,cuisine}) => {
  const {resName, cuisine} = props;
  console.log(props);

  return(
    <div className="res-card" style={{ backgroundColor : "#f0f0f0"}}>
      <img
        className="res-logo"  
        alt="res-logo" 
        src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/zlbg7ordvuiyavvqrfho" 
      />
      <h3>{props.resName}</h3>
      <h4>{props.cuisine}</h4>
      <h4>4.3</h4>
      <h4>30-40 mins</h4>
    </div>
  )
}

const Body = () => {
  return (
    <div className="body">
      <div className="search">Serach</div>
      <div className="res-container">
        <RestaurantCard
         resName="KFC" 
         cuisine="Burger"
         />
        <RestaurantCard
         resName="Burger King" 
         cuisine="Burger"
        />
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body/>
      {/* Footer */}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);

import { useState } from "react";
import { LOGO_URL } from "../utils/constant";

const Header = () => {

  const [btnNameReact, setBtnNameReact] = useState("Login");
  console.log("Header render");

  return (
    <div className="header">
      <div className="logo-container">
        <img
          src={LOGO_URL}
          alt=""
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>🛒</li>
          <button className="login" 
          onClick={()=>{
            btnNameReact === "Login" ?
            setBtnNameReact("Logout") 
            : setBtnNameReact("Login");
            console.log(btnNameReact);
          }}>{btnNameReact}</button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
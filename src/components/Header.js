import { LOGO_URL } from "../utils/constant";

const Header = () => {

  let btnLogin = "Login";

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
            btnLogin = "Logout";
            console.log(btnLogin)
          }}>{btnLogin}</button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
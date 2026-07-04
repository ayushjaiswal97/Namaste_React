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

export default Header;
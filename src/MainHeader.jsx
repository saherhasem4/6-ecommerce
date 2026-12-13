import "./MainHeader.css";
import Logo from "./assets/images/logo-white.png";
import MobileLogoWhite from "./assets/images/mobile-logo-white.png";
import SearchIcon from "./assets/images/icons/search-icon.png";
import CartIcon from "./assets/images/icons/cart-icon.png";
import { Link } from "react-router";
import { useProject } from "./contexts/ProjectProvider";

export default function MainHeader() {
  const { cart } = useProject();
  let totalQuantity = 0;
  cart.forEach((cartItem) => (totalQuantity += cartItem.quantity));
  return (
    <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <img className="logo" src={Logo} />
          <img className="mobile-logo" src={MobileLogoWhite} />
        </Link>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />

        <button className="search-button">
          <img className="search-icon" src={SearchIcon} />
        </button>
      </div>

      <div className="right-section">
        <Link to="/orders" className="orders-link header-link">
          <span className="orders-text">Orders</span>
        </Link>

        <Link to={"/checkout"} className="cart-link header-link">
          <img className="cart-icon" src={CartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>
  );
}

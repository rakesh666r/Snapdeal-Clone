import { Link } from "react-router";
import "./Navbar.css";
import imgAccountCircle24Dp666666Fill0Wght400Grad0 from "../../assets/icons/ui/account_circle_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";
import imgAddBusiness24Dp2B2B2BFill0Wght400Grad0Op from "../../assets/icons/ui/add_business_24dp_2B2B2B_FILL0_wght400_GRAD0_opsz24.svg";
import imgArticleShortcut24Dp2B2B2BFill0Wght400Gra from "../../assets/icons/ui/article_shortcut_24dp_2B2B2B_FILL0_wght400_GRAD0_opsz24.svg";
import imgHelp24Dp2B2B2BFill0Wght400Grad0Opsz24 from "../../assets/icons/ui/help_24dp_2B2B2B_FILL0_wght400_GRAD0_opsz24.svg";
import imgRemoveShoppingCart24Dp666666Fill0Wght400 from "../../assets/icons/ui/remove_shopping_cart_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";
import imgSnapdealNewOfficialLogo from "../../assets/logo/Snapdeal_new_official_logo.png";
import searchIcon from "../../assets/icons/ui/search_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";



const Navbar = () => {
  return (
    <div className="user-navbar">
      <div className="container">
        <div className="topNavbar">
          <div className="tnLeft">
            <p>FREE Delivery</p>
            <p>7 Days Easy Return</p>
            <p>Best Prices</p>
          </div>
          <div className="tnRight">
            <div>
              <img
                src={imgArticleShortcut24Dp2B2B2BFill0Wght400Gra}
                alt=""
                className="tnRightImage"
              />
              <p>Our Blog</p>
            </div>
            <div>
              <img
                src={imgHelp24Dp2B2B2BFill0Wght400Grad0Opsz24}
                alt=""
                className="tnRightImage"
              />
              <p>Help Center</p>
            </div>
            <div>
              <img
                src={imgAddBusiness24Dp2B2B2BFill0Wght400Grad0Op}
                alt=""
                className="tnRightImage"
              />
              <p>Sell On Snapdeal</p>
            </div>
          </div>
        </div>
        <div className="bottomNavbar">
          <div className="btLeft">
            <Link
              to="/"
              style={{
                display: "contents",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <img
                src={imgSnapdealNewOfficialLogo}
                alt="logo"
                className="logo"
              />
            </Link>
          </div>
          <div className="search">
            <img src={searchIcon} alt="" />
            <input type="text" placeholder={"Search for Brands & Products"} />
          </div>
          <div className="btRight">
            <Link
              to="/login"
              style={{
                display: "contents",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <div>
                <img src={imgAccountCircle24Dp666666Fill0Wght400Grad0} alt="" />
                <p>Login</p>
              </div>
            </Link>
            <Link
              to="/cart"
              style={{
                display: "contents",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <div>
                <img src={imgRemoveShoppingCart24Dp666666Fill0Wght400} alt="" />
                <p>MyCart</p>
              </div>
            </Link>
            <button>
              <a href="#">Download App</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

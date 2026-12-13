import "./Payment.css";
import imgAccountCircle24Dp666666Fill0Wght400Grad0 from "../../assets/icons/ui/account_circle_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";
import imgClose20DpFfffffFill0Wght400Grad0Opsz20 from "../../assets/icons/ui/close_20dp_FFFFFF_FILL0_wght400_GRAD0_opsz20.svg";
import imgKeyboardArrowDown16DpFfffffFill0Wght300G from "../../assets/icons/ui/keyboard_arrow_down_16dp_FFFFFF_FILL0_wght300_GRAD0_opsz20.svg";
import imgKeyboardArrowUp16Dp000000Fill0Wght300Gra from "../../assets/icons/ui/keyboard_arrow_up_16dp_000000_FILL0_wght300_GRAD0_opsz20.svg";
import imgKeyboardDoubleArrowRight24Dp666666Fill0W from "../../assets/icons/ui/keyboard_double_arrow_right_24dp_666666_FILL0_wght300_GRAD0_opsz40.svg";
import imgLoopaBlackLeatherMenSSdl3445302761Bf880 from "../../assets/products/Loopa-Black-Leather-Men-s-SDL344530276-1-bf880.jpg";
import imgRazorpayIcon from "../../assets/icons/payment/razorpay-icon.svg";

const Payment = () => {
  return (
    <div className="page-payment">
      <div className="wrapper">
        <div className="navbarCNT">
          <div className="navbar">
            <p>snapdeal</p>
            <div style={{ display: "flex", marginLeft: "490px", gap: "12px" }}>
              <div style={{ display: "flex" }}>
                <span style={{ fontSize: "16px", cursor: "pointer" }}>
                  English
                </span>{" "}
                <img src={imgKeyboardArrowDown16DpFfffffFill0Wght300G} alt="" />
              </div>
              <img
                style={{
                  background: "rgba(255, 255, 255, 0.15)",
                  cursor: "pointer",
                }}
                src={imgClose20DpFfffffFill0Wght400Grad0Opsz20}
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="container">
          {/* left side */}
          <div className="leftSection">
            <div className="topbar">
              <span
                style={{
                  color: "#e40046",
                  fontSize: "16px",
                  padding: "0px 2px",
                  fontFamily:
                    "Inter, lato, ubuntu, helvetica, sans-serif !important",
                }}
              >
                Summary
              </span>{" "}
              <img src={imgKeyboardDoubleArrowRight24Dp666666Fill0W} alt="" />{" "}
              <span
                style={{
                  fontSize: "16px",
                  padding: "0px 2px",
                  fontFamily:
                    "Inter, lato, ubuntu, helvetica, sans-serif !important",
                }}
              >
                Address
              </span>{" "}
              <img src={imgKeyboardDoubleArrowRight24Dp666666Fill0W} alt="" />{" "}
              <span
                style={{
                  fontSize: "16px",
                  padding: "0px 2px",
                  fontFamily:
                    "Inter, lato, ubuntu, helvetica, sans-serif !important",
                }}
              >
                Payment
              </span>
            </div>
            <div className="contactDetailsCNT">
              <div className="contactDetails">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <img
                    style={{
                      background: "rgba(182, 181, 181, 0.183)",
                      borderRadius: "50px",
                    }}
                    src={imgAccountCircle24Dp666666Fill0Wght400Grad0}
                    alt=""
                  />{" "}
                  <span
                    style={{ fontWeight: "600", padding: "0px 0px 0px 10px" }}
                  >
                    Contact Details
                  </span>
                </div>
                <div className="phoneBox">
                  <label>Phone Number</label>
                  <div className="inputBox">
                    <div className="countryCode">
                      +91 <span>▼</span>
                    </div>
                    <input type="text" placeholder="" />
                  </div>
                  <div className="checkboxBox">
                    <input type="checkbox" id="offers" defaultChecked />{" "}
                    <label htmlFor="offers">
                      Notify me with offers and updates
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ padding: "12px 24px" }}>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: "500",
                  fontFamily:
                    "Inter, lato, ubuntu, helvetica, sans-serif !important",
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                Account{" "}
                <img
                  style={{ cursor: "pointer" }}
                  src={imgKeyboardArrowUp16Dp000000Fill0Wght300Gra}
                  alt=""
                />
              </div>
            </div>
            <div className="BTNcontainer">
              <span
                style={{
                  fontWeight: "600",
                  lineHeight: "18px",
                  color: "#171a1e",
                }}
              >
                ₹ 167
              </span>{" "}
              <button>Continue</button>
            </div>
          </div>
          {/* right side */}
          <div className="rightSection">
            <div>
              <span
                style={{
                  width: "122px",
                  fontSize: "16px",
                  marginBottom: "32px",
                  marginTop: "0",
                  lineHeight: "21px",
                  fontWeight: "600",
                  display: "flex",
                  justifySelf: "center",
                }}
              >
                Order Summary
              </span>
              <div className="productDESC">
                <img
                  style={{
                    height: "56px",
                    width: "56px",
                    border: "0.7px solid #8d97a133",
                    borderRadius: "2px",
                  }}
                  src={imgLoopaBlackLeatherMenSSdl3445302761Bf880}
                  alt=""
                />
                <div>
                  <p>Loopa - Black Leather Men's...</p>
                  <p
                    style={{
                      color: "#676a6d",
                      fontWeight: "400",
                      marginTop: "5px",
                    }}
                  >
                    Qty: 1
                  </p>
                </div>
                <div>
                  <p>₹167</p>
                </div>
              </div>
              <hr />
              <div className="priceCNT">
                <div>Price</div>
                <div>₹167</div>
              </div>
            </div>
            <div className="paymentmethod">
              <span
                style={{
                  fontSize: "12px",
                  fontStyle: "italic",
                  fontWeight: "400",
                  lineHeight: "14px",
                  color: "#414449",
                }}
              >
                Secured by
              </span>{" "}
              <img
                style={{ height: "17px", width: "110px" }}
                src={imgRazorpayIcon}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

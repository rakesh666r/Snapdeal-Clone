import "./OrderConfirmation.css";
import imgArrowForwardIos19Dp25A8EdFill0Wght400Gra from "../../assets/icons/ui/arrow_forward_ios_19dp_25A8ED_FILL0_wght400_GRAD0_opsz20.svg";
import imgCalendarMonth16Dp7A8383Fill0Wght400Grad0 from "../../assets/icons/ui/calendar_month_16dp_7A8383_FILL0_wght400_GRAD0_opsz20.svg";
import imgCancel17DpB7B7B7Fill0Wght400Grad0Opsz20 from "../../assets/icons/ui/cancel_17dp_B7B7B7_FILL0_wght400_GRAD0_opsz20.svg";
import imgDistance17DpB7B7B7Fill0Wght400Grad0Opsz2 from "../../assets/icons/ui/distance_17dp_B7B7B7_FILL0_wght400_GRAD0_opsz20.svg";
import imgHome16Dp7A8383Fill0Wght400Grad0Opsz20 from "../../assets/icons/ui/home_16dp_7A8383_FILL0_wght400_GRAD0_opsz20.svg";
import imgLoopaBlackLeatherMenSSdl3445302761Bf880 from "../../assets/products/Loopa-Black-Leather-Men-s-SDL344530276-1-bf880.jpg";
import imgUndo17DpB7B7B7Fill0Wght400Grad0Opsz20 from "../../assets/icons/ui/undo_17dp_B7B7B7_FILL0_wght400_GRAD0_opsz20.svg";

const OrderConfirmation = () => {
  return (
    <div className="page-order-confirmation">
      <div className="wrapper">
        <div className="thankyou-text">
          <h3>Thank You Rakesh!</h3>
          <p>
            Your order ( Order ID: 65039000041 ) has been placed successfully.
          </p>
        </div>
        <div className="container">
          <div className="leftSection">
            <div className="lsTop">
              <div
                style={{
                  color: "#666",
                  fontSize: "14px",
                  marginTop: "2px",
                  width: "58.33333%",
                  float: "left",
                }}
              >
                Total Products: 1
              </div>
              <div
                style={{
                  marginTop: "2px",
                  paddingLeft: "0px !important",
                  width: "20.83333%",
                }}
              >
                Status
              </div>
              <div
                style={{
                  marginTop: "2px 0px 0px",
                  padding: "0px 8px",
                  width: "20.83333%",
                }}
              >
                <p
                  style={{
                    marginRight: "10px",
                    textAlign: "right",
                    marginBottom: "15px",
                  }}
                >
                  Price
                </p>
              </div>
            </div>
            <ul>
              <li>
                <img
                  style={{ width: "80px", height: "93px", cursor: "pointer" }}
                  src={imgLoopaBlackLeatherMenSSdl3445302761Bf880}
                  alt=""
                />
                <div
                  style={{
                    width: "45.83333%",
                    padding: "0px 8px",
                    // width: "320px",
                    height: "170px",
                  }}
                >
                  <p
                    style={{
                      lineHeight: "20px",
                      fontSize: "14px",
                      font: "inherit",
                      color: "#666666",
                      height: "42px",
                      cursor: "pointer",
                    }}
                  >
                    Loopa - Black Leather Men's Formal Belt ( Pack of 1 )
                  </p>
                  <p
                    style={{
                      color: "#999",
                      margin: "3px 0px",
                      fontSize: "13px",
                    }}
                  >
                    Size: Free Size
                  </p>
                  <p
                    style={{
                      color: "#999",
                      margin: "3px 0px",
                      fontSize: "13px",
                    }}
                  >
                    Color: Black
                  </p>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#999999",
                      marginTop: "30px",
                      justifyContent: "center",
                      display: "flex",
                      float: "left",
                    }}
                  >
                    <img
                      style={{ height: "15px", width: "15px" }}
                      src={imgCalendarMonth16Dp7A8383Fill0Wght400Grad0}
                      alt=""
                    />{" "}
                    <span
                      style={{
                        margin: "-3px 0px 0px 13px",
                        lineHeight: "19px",
                        width: "134.88px",
                      }}
                    >
                      Expected Delivery:02 Aug 2026 - 04 Aug 2026
                    </span>
                  </div>
                </div>
                <div style={{ marginLeft: "40px" }}>
                  <p style={{ fontSize: "13px", color: "#666" }}>Cancelled</p>
                </div>
                <div style={{ marginLeft: "180px" }}>
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    Total: Rs. 167
                  </span>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#25a8ed !important",
                      marginTop: "9px",
                      cursor: "pointer",
                    }}
                  >
                    Order Details{" "}
                    <img
                      style={{ height: "12px", width: "15px" }}
                      src={imgArrowForwardIos19Dp25A8EdFill0Wght400Gra}
                      alt=""
                    />
                  </p>
                </div>
              </li>
            </ul>
            <div className="lsBottom">
              <div style={{ width: "50.33333%" }}>
                <div
                  style={{
                    fontSize: "15px",
                    color: "#5a5a59",
                    marginBottom: "12px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <img
                    style={{ height: "16px", width: "16px" }}
                    src={imgHome16Dp7A8383Fill0Wght400Grad0Opsz20}
                    alt=""
                  />{" "}
                  Shipping Address:
                </div>
                <p
                  style={{
                    lineHeight: "20px",
                    marginLeft: "26px",
                    color: "#999999",
                    fontSize: "13px",
                  }}
                >
                  near aims hospital,
                </p>
                <p
                  style={{
                    lineHeight: "20px",
                    marginLeft: "26px",
                    color: "#999999",
                    fontSize: "13px",
                  }}
                >
                  Casa Regalia F lakeshore greens, Khoni Dombivili east, Thane -
                  421204, Maharashtra
                </p>
                <p
                  style={{
                    lineHeight: "20px",
                    marginLeft: "26px",
                    color: "#999999",
                    fontSize: "13px",
                  }}
                >
                  rakeshsingh89012@gmail.com
                </p>
                <p
                  style={{
                    lineHeight: "20px",
                    marginLeft: "26px",
                    color: "#999999",
                    fontSize: "13px",
                  }}
                >
                  +91 1234567890
                </p>
              </div>
              <div
                style={{
                  width: "290px",
                  height: "24px",
                  display: "flex",
                  justifyContent: "space-between",
                  marginLeft: "130px",
                }}
              >
                <span style={{ fontSize: "15px", color: "#999999" }}>
                  Payable on Delivery:
                </span>{" "}
                <span
                  style={{
                    padding: "0 8px",
                    fontSize: "15px",
                    color: "#666666",
                  }}
                >
                  Rs. 167
                </span>
              </div>
            </div>
          </div>
          <div className="rightSection">
            <div className="rsContent">
              <span style={{ fontSize: "14px", color: "#666" }}>
                Easily track &amp; Manage using My orders
              </span>
              <div style={{ marginTop: "20px" }}>
                <div className="track">
                  <img
                    src={imgDistance17DpB7B7B7Fill0Wght400Grad0Opsz2}
                    alt=""
                  />{" "}
                  <span>Track</span>
                </div>
                <div className="cancel">
                  <img
                    src={imgCancel17DpB7B7B7Fill0Wght400Grad0Opsz20}
                    alt=""
                  />{" "}
                  <span>Cancel</span>
                </div>
                <div className="return">
                  <img src={imgUndo17DpB7B7B7Fill0Wght400Grad0Opsz20} alt="" />{" "}
                  <span>Return/Replace</span>
                </div>
              </div>
              <button>My orders</button>
              <div>
                <button style={{ borderColor: "#333", background: "#333" }}>
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div
            style={{
              width: "70%",
              borderRight: "solid 1px #e5e5e5",
              padding: "30px",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                color: "#5a5a59",
                marginBottom: "12px",
              }}
            >
              Wish to return or cancel an item from your order? Don't worry,
              simply visit MY ORDERS
            </span>
            <p
              style={{
                width: "90%",
                fontSize: "12px",
                color: "#999999",
                marginTop: "10px",
                lineHeight: "20px",
              }}
            >
              Refund/Replacement will be issued only once we receive your item
              with all original packing, invoice, MRP sticker and tags. Item
              should be unused, unsoiled and additional accessories (eg. belts,
              buckles, etc.) should be included in the package.
            </p>
          </div>
          <div
            style={{
              padding: "30px",
              // padding: "0 30px 20px 30px",
              margin: "0",
              fontSize: "14px",
              width: "246px",
              height: "85px",
            }}
          >
            <button>My orders</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;

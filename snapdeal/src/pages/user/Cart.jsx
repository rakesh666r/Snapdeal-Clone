import "./Cart.css";
import imgAssuredWorkload24Dp9E9E9EFill0Wght400Gra from "../../assets/icons/ui/assured_workload_24dp_9E9E9E_FILL0_wght400_GRAD0_opsz24.svg";
import imgClose24Dp000000Fill0Wght400Grad0Opsz24 from "../../assets/icons/ui/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
import imgEdit24Dp666666Fill0Wght400Grad0Opsz24 from "../../assets/icons/ui/edit_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";
import imgKeyboardArrowDown24Dp9E9E9EFill0Wght400G from "../../assets/icons/ui/keyboard_arrow_down_24dp_9E9E9E_FILL0_wght400_GRAD0_opsz24.svg";
import imgLoopaBlackLeatherMenSSdl3445302761Bf880 from "../../assets/products/Loopa-Black-Leather-Men-s-SDL344530276-1-bf880.jpg";
import imgShield24Dp9E9E9EFill0Wght400Grad0Opsz24 from "../../assets/icons/ui/shield_24dp_9E9E9E_FILL0_wght400_GRAD0_opsz24.svg";

const Cart = () => {
  return (
    <div className="page-cart">
      <div className="container">
        <div className="upperCNT">
          <h3>
            Shopping Cart <span>(1 Item)</span>
          </h3>
          <img src={imgClose24Dp000000Fill0Wght400Grad0Opsz24} alt="" />
        </div>
        <div className="middleCNT">
          <span style={{ color: "#999999" }}>Item Details</span>{" "}
          <span
            style={{
              marginLeft: "270px",
              marginRight: "20px",
              color: "#999999",
            }}
          >
            Price
          </span>{" "}
          <span style={{ color: "#999999" }}>Quantity</span>
          <p>
            Showing Availability at <span>421204</span>{" "}
            <img src={imgEdit24Dp666666Fill0Wght400Grad0Opsz24} alt="" />
          </p>
          <p>Subtotal</p>
        </div>
        <div className="downCNT">
          <img
            style={{ height: "80px", width: "80px", marginLeft: "-25px" }}
            src={imgLoopaBlackLeatherMenSSdl3445302761Bf880}
            alt=""
          />
          <div className="productDesc">
            <h4>
              Loopa - Black Leather Men's
              <br />
              Formal Belt ( Pack of 1 )
            </h4>
            <p style={{ marginTop: "10px", fontSize: "12px" }}>
              <span>Size: Free Size</span> <span>|</span>{" "}
              <span>Color: Black</span>
            </p>
          </div>
          <span style={{ color: "#666" }}>Rs. 167</span>
          <div className="quantity">
            1 <img src={imgKeyboardArrowDown24Dp9E9E9EFill0Wght400G} alt="" />
          </div>
          <p style={{ color: "#666" }}>
            Standard Delivery By 28 Jul - 30 Jul{" "}
            <span style={{ color: "#60bf79" }}>FREE</span>
          </p>
          <span style={{ color: "#666" }}>Rs. 167</span>
        </div>
        <span style={{ color: "#666", fontSize: "14px", marginLeft: "160px" }}>
          x
        </span>{" "}
        <span style={{ color: "#666", fontSize: "12px", marginLeft: "4px" }}>
          REMOVE
        </span>
      </div>
      <div className="bottomCNT">
        <div>
          <div
            style={{
              color: "#dddddd",
              fontSize: "13px",
              lineHeight: "20px",
              fontSize: "13px",
              marginBottom: "15px",
            }}
          >
            Delivery and payment options can be selected later
          </div>
          <div>
            <img
              style={{ height: "14px", width: "14px" }}
              src={imgShield24Dp9E9E9EFill0Wght400Grad0Opsz24}
              alt=""
            />{" "}
            <span>Safe and Secure Payments</span>
          </div>
          <div style={{ marginTop: "6px" }}>
            <img
              style={{ height: "14px", width: "14px" }}
              src={imgAssuredWorkload24Dp9E9E9EFill0Wght400Gra}
              alt=""
            />{" "}
            <span>100% Payment Protection, Easy Returns Policy</span>
          </div>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              lineHeight: "22px",
              width: "256px",
            }}
          >
            <span>Sub Total:</span>{" "}
            <span style={{ color: "#ffffff" }}>Rs. 167</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              lineHeight: "22px",
              width: "256px",
            }}
          >
            <span>Delivery Charges:</span>{" "}
            <span style={{ color: "#60bf79" }}>FREE</span>
          </div>
        </div>
        <div
          style={{
            width: "240px",
            height: "46px",
            padding: "5px 30px",
            background: "#e40046",
            borderRadius: "4px",
          }}
        >
          <button>PROCEED TO PAY RS. 167</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

import "./SingleProduct.css";
import imgAmytel10000Mah5V1ASdl41969250714D7A5 from "../../assets/products/power-bank/AMYTEL-10000-mAh-5V-1A-SDL419692507-1-4d7a5.jpg";
import imgAmytel10000Mah5V1ASdl4196925072D60E9 from "../../assets/products/power-bank/AMYTEL-10000-mAh-5V-1A-SDL419692507-2-d60e9.jpg";
import imgAmytel10000Mah5V1ASdl422592280195Ac4 from "../../assets/products/power-bank/AMYTEL-10000-mAh-5V-1A-SDL422592280-1-95ac4.jpg";
import imgAmytel10000Mah5V1ASdl42423676010Ae4C from "../../assets/products/power-bank/AMYTEL-10000-mAh-5V-1A-SDL424236760-1-0ae4c.jpg";
import imgAmytel10000Mah5V1ASdl4582344051B4C67 from "../../assets/products/power-bank/AMYTEL-10000-mAh-5V-1A-SDL458234405-1-b4c67.jpg";
import imgSearch24Dp666666Fill0Wght400Grad0Opsz24 from "../../assets/icons/ui/search_24dp_666666_FILL0_wght400_GRAD0_opsz24.svg";

const SingleProduct = () => {
  return (
    <div className="page-single-product">
      {/* navbar */}
      <div className="navbar">
        <span>Home</span> <span>&gt;</span> <span>Mobiles &amp; Tablets</span>{" "}
        <span>&gt;</span> <span>Mobiles Accessories</span> <span>&gt;</span>{" "}
        <span>Power Banks</span> <span>&gt;</span>{" "}
        <span className="lastElement">
          AMYTEL 10000 -mAh 5V/1A Li-Ion Power Bank
        </span>
      </div>
      <div className="Container">
        <div className="productPage">
          {/* Left Side */}
          <div className="leftSection">
            <div className="leftImage">
              <img src={imgAmytel10000Mah5V1ASdl41969250714D7A5} />{" "}
              <img src={imgAmytel10000Mah5V1ASdl4196925072D60E9} />
            </div>
            <div className="mainImage">
              <img src={imgAmytel10000Mah5V1ASdl41969250714D7A5} />
            </div>
            <div className="zoomText">
              <img
                src={imgSearch24Dp666666Fill0Wght400Grad0Opsz24}
                alt=""
                style={{ height: "15px", width: "15px", marginBottom: "-2px" }}
              />{" "}
              Hover to zoom
            </div>
          </div>
          {/* Right Side */}
          <div className="rightSection">
            <h1>AMYTEL 10000-mAh 5V/1A Li-Ion Power Bank</h1>
            <div className="rating">
              ★★★★☆ <span style={{ color: "#999" }}>(3.6)</span>{" "}
              <span>427 Ratings</span> <span style={{ color: "#eee" }}>|</span>{" "}
              <span className="effect">20 Reviews</span>{" "}
              <span style={{ color: "#eee" }}>|</span>{" "}
              <span>Have a question?</span>
            </div>
            <hr />
            <p className="mrp">
              MRP
              <del>Rs.2999</del>
              (Inclusive of all taxes)
            </p>
            <div className="priceBox">
              <span className="price">Rs.379</span>{" "}
              <span className="offer">87% OFF</span>
            </div>
            <div style={{ background: "#f7f7f7" }}>
              <div className="colorSection">
                <div className="colorTitle">Color</div>
                <div className="colors">
                  <div className="colorCard active">
                    <img src={imgAmytel10000Mah5V1ASdl41969250714D7A5} />{" "}
                    <span>Black</span>
                  </div>
                  <div className="colorCard">
                    <img src={imgAmytel10000Mah5V1ASdl422592280195Ac4} />{" "}
                    <span>Blue</span>
                  </div>
                  <div className="colorCard">
                    <img src={imgAmytel10000Mah5V1ASdl42423676010Ae4C} />{" "}
                    <span>Pink</span>
                  </div>
                  <div className="colorCard">
                    <img src={imgAmytel10000Mah5V1ASdl4582344051B4C67} />{" "}
                    <span>White</span>
                  </div>
                </div>
              </div>
              <div className="buttons">
                <button className="buyBtn">BUY NOW</button>{" "}
                <button className="cartBtn">ADD TO CART</button>
              </div>
              <div className="delivery">
                <div className="deliveryRow">
                  <span className="deliveryTitle">Delivery</span>
                  <div className="deliveryInfo">
                    <p>
                      Item is available at{" "}
                      <span style={{ color: "#606060" }}>421204.</span>{" "}
                      <span className="change">Change</span>
                    </p>
                    <ul>
                      <li>
                        <span style={{ color: "#606060" }}>
                          Delivery in 7-9 days
                        </span>{" "}
                        <span className="free">Free</span>
                      </li>
                      <li>
                        <span style={{ color: "#606060" }}>
                          Cash on Delivery also available for this location
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* Specification Section */}
            <div className="specSection">
              <div className="specColumn">
                <ul>
                  <li>AMYTEL</li>
                  <li>No of Output Ports: 2</li>
                </ul>
              </div>
              <div className="specColumn">
                <ul>
                  <li>Battery Type: Li-Ion</li>
                  <li>Output Power: 5V/1A</li>
                </ul>
              </div>
              <div className="specColumn">
                <ul>
                  <li>mAh (Capacity): 10000</li>
                  <p className="blue">View all item details</p>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;

import { Link } from "react-router";
import "./ProductDetails.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const ProductDetails = () => {
  return (
    <div className="seller-product-details">
      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar" id="sidebar">
          <div className="logo">
            <img
              src={imgSdlogo}
              alt=""
              style={{ height: "42px", width: "200px" }}
            />
          </div>
          <ul className="menu">
            <li>
              <Link to="/seller/dashboard">
                <i className="fa-solid fa-chart-line"></i> Dashboard
              </Link>
            </li>
            <li>
              <Link to="/seller/orders">
                <i className="fa-solid fa-box"></i> Orders
              </Link>
            </li>
            <li className="active">
              <Link to="/seller/products">
                <i className="fa-solid fa-cube"></i> Products
              </Link>
            </li>
            <li>
              <Link to="/seller/payments">
                <i className="fa-solid fa-wallet"></i> Payments
              </Link>
            </li>
            <li>
              <a href="#">
                <i className="fa-solid fa-chart-column"></i> Reports
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fa-solid fa-gear"></i> Settings
              </a>
            </li>
          </ul>
        </aside>
        {/* Main Section */}
        <main className="main">
          {/* Navbar */}
          <nav className="navbar">
            <div className="left-nav">
              <button id="toggleBtn">
                <i className="fa-solid fa-bars"></i>
              </button>
              <div className="search-box">
                <i className="fa-solid fa-magnifying-glass"></i>{" "}
                <input type="text" placeholder="Search" />
              </div>
            </div>
            <div className="right-nav">
              <div className="icon-box">
                <i className="fa-regular fa-bell"></i>
              </div>
              <div className="profile">
                <img src="https://i.pravatar.cc/40" alt="" />
                <div>
                  <h4>Rakesh</h4>
                  <p>Seller</p>
                </div>
              </div>
            </div>
          </nav>
          {/* Content Area */}
          <section className="content">
            <div className="page-header">
              <div>
                <h1>Product Details</h1>
                <p>View and manage product information.</p>
              </div>
              <button className="edit-btn">Edit Product</button>
            </div>
            <div className="product-wrapper">
              {/* Left */}
              <div className="product-images">
                <div className="main-image">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
                    alt=""
                  />
                </div>
                <div className="thumbs">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
                    alt=""
                  />{" "}
                  <img
                    src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"
                    alt=""
                  />{" "}
                  <img
                    src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800"
                    alt=""
                  />
                </div>
              </div>
              {/* Right */}
              <div className="product-info">
                <span className="category">Sports Shoes</span>
                <h2>Nike Air Max Running Shoes</h2>
                <div className="price-row">
                  <h3>₹4,999</h3>
                  <span className="old-price">₹6,999</span>{" "}
                  <span className="discount">29% OFF</span>
                </div>
                <div className="stock">In Stock (126 Units)</div>
                <p className="description">
                  Lightweight running shoes designed for comfort, durability and
                  all-day performance.
                </p>
                <div className="attributes">
                  <div>
                    <strong>Brand:</strong> Nike
                  </div>
                  <div>
                    <strong>Color:</strong> Red
                  </div>
                  <div>
                    <strong>Size:</strong> 7, 8, 9, 10
                  </div>
                  <div>
                    <strong>Material:</strong> Mesh
                  </div>
                </div>
              </div>
            </div>
            {/* Statistics */}
            <div className="stats-grid">
              <div className="stat-box">
                <h3>842</h3>
                <span>Total Sold</span>
              </div>
              <div className="stat-box">
                <h3>₹8.4L</h3>
                <span>Revenue</span>
              </div>
              <div className="stat-box">
                <h3>4.7 ★</h3>
                <span>Rating</span>
              </div>
              <div className="stat-box">
                <h3>126</h3>
                <span>Available Stock</span>
              </div>
            </div>
            {/* Recent Orders */}
            <div className="table-card">
              <div className="table-header">
                <h3>Recent Orders</h3>
                <a href="#">View All Orders</a>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#ORD1021</td>
                      <td>Amit Sharma</td>
                      <td>12 Aug 2026</td>
                      <td>₹4,999</td>
                      <td>
                        <span className="success">Delivered</span>
                      </td>
                    </tr>
                    <tr>
                      <td>#ORD1022</td>
                      <td>Rahul Singh</td>
                      <td>11 Aug 2026</td>
                      <td>₹4,999</td>
                      <td>
                        <span className="pending">Shipped</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ProductDetails;

import { Link } from "react-router";
import "./Payment2.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";
import imgSearch20Dp999999Fill0Wght400Grad0Opsz20 from "../../assets/seller/icons/search_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";

const Payment2 = () => {
  return (
    <div className="seller-payment-2">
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
            <li>
              <Link to="/seller/products">
                <i className="fa-solid fa-cube"></i> Products
              </Link>
            </li>
            <li className="active">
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
          <div className="dashboard-container">
            {/* Top Actions */}
            <div className="top-actions">
              <div className="search-box">
                <img src={imgSearch20Dp999999Fill0Wght400Grad0Opsz20} alt="" />{" "}
                <input type="text" placeholder="Search Transaction ID" />
              </div>
              <button className="download-btn">
                <div>
                  <div className="download-title">Download</div>
                  <div className="download-subtitle">
                    Settlement &amp; GST Reports
                  </div>
                </div>
              </button>
            </div>
            {/* Payment Summary */}
            <div className="summary-section">
              <div className="summary-card">
                <span>Total Earnings</span>
                <h2>₹12,48,920.75</h2>
              </div>
              <div className="summary-card">
                <span>Pending Settlement</span>
                <h2>₹84,520.00</h2>
              </div>
              <div className="summary-card">
                <span>Available Balance</span>
                <h2>₹2,15,340.55</h2>
              </div>
            </div>
            {/* Settlement Cards */}
            <div className="payment-grid">
              <div className="payment-card">
                <h3>This Month Earnings</h3>
                <div className="amount">₹1,64,850.25</div>
                <p className="green">+12.8% from last month</p>
                <button>View Monthly Details</button>
              </div>
              <div className="payment-card">
                <h3>Next Settlement</h3>
                <div className="amount">₹84,520.00</div>
                <p>Expected Credit: 15 Aug 2026</p>
                <button>Settlement Details</button>
              </div>
            </div>
            {/* Transactions Table */}
            <div className="table-card">
              <div className="table-header">
                <h3>Recent Transactions</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Date</th>
                    <th>Order ID</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>TXN10231</td>
                    <td>12 Aug 2026</td>
                    <td>#ORD8921</td>
                    <td>₹2,499</td>
                    <td>
                      <span className="success">Settled</span>
                    </td>
                  </tr>
                  <tr>
                    <td>TXN10232</td>
                    <td>11 Aug 2026</td>
                    <td>#ORD8922</td>
                    <td>₹3,299</td>
                    <td>
                      <span className="pending">Pending</span>
                    </td>
                  </tr>
                  <tr>
                    <td>TXN10233</td>
                    <td>10 Aug 2026</td>
                    <td>#ORD8923</td>
                    <td>₹1,199</td>
                    <td>
                      <span className="success">Settled</span>
                    </td>
                  </tr>
                  <tr>
                    <td>TXN10234</td>
                    <td>09 Aug 2026</td>
                    <td>#ORD8924</td>
                    <td>₹899</td>
                    <td>
                      <span className="failed">Failed</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Payment2;

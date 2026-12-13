import { Link } from "react-router";
import "./Orders.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const Orders = () => {
  return (
    <div className="seller-orders">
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
            <li className="active">
              <Link to="/seller/orders">
                <i className="fa-solid fa-box"></i> Orders
              </Link>
            </li>
            <li>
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
                <h1>Orders</h1>
                <p>Manage customer orders and shipments.</p>
              </div>
              <button className="download-btn">Export Orders</button>
            </div>
            {/* Filters */}
            <div className="orders-filters">
              <div className="search-order">
                <input
                  type="text"
                  placeholder="Search Order ID, Customer Name"
                />
              </div>
              <select>
                <option>All Status</option>
                <option>Delivered</option>
                <option>Shipped</option>
                <option>Processing</option>
                <option>Cancelled</option>
              </select>{" "}
              <select>
                <option>Last 30 Days</option>
                <option>Last 7 Days</option>
                <option>Today</option>
              </select>
            </div>
            {/* Order Summary */}
            <div className="order-summary">
              <div className="summary-box">
                <h3>1,248</h3>
                <span>Total Orders</span>
              </div>
              <div className="summary-box">
                <h3>224</h3>
                <span>Processing</span>
              </div>
              <div className="summary-box">
                <h3>811</h3>
                <span>Delivered</span>
              </div>
              <div className="summary-box">
                <h3>37</h3>
                <span>Cancelled</span>
              </div>
            </div>
            {/* Orders Table */}
            <div className="orders-table-card">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#10231</td>
                    <td>12 Aug 2026</td>
                    <td>Amit Sharma</td>
                    <td>Bluetooth Speaker</td>
                    <td>1</td>
                    <td>₹2,499</td>
                    <td>
                      <span className="status delivered">Delivered</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#10232</td>
                    <td>12 Aug 2026</td>
                    <td>Rahul Singh</td>
                    <td>Gaming Keyboard</td>
                    <td>1</td>
                    <td>₹3,299</td>
                    <td>
                      <span className="status shipped">Shipped</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#10233</td>
                    <td>11 Aug 2026</td>
                    <td>Neha Patel</td>
                    <td>USB Hub</td>
                    <td>2</td>
                    <td>₹1,598</td>
                    <td>
                      <span className="status processing">Processing</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#10234</td>
                    <td>11 Aug 2026</td>
                    <td>Priya Verma</td>
                    <td>Wireless Mouse</td>
                    <td>1</td>
                    <td>₹899</td>
                    <td>
                      <span className="status cancelled">Cancelled</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#10235</td>
                    <td>10 Aug 2026</td>
                    <td>Rohit Kumar</td>
                    <td>Monitor Stand</td>
                    <td>1</td>
                    <td>₹1,999</td>
                    <td>
                      <span className="status delivered">Delivered</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#10236</td>
                    <td>10 Aug 2026</td>
                    <td>Sneha Gupta</td>
                    <td>Headphones</td>
                    <td>1</td>
                    <td>₹4,999</td>
                    <td>
                      <span className="status shipped">Shipped</span>
                    </td>
                    <td>
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* Pagination */}
              <div className="pagination">
                <button>Previous</button>{" "}
                <button className="active-page">1</button> <button>2</button>{" "}
                <button>3</button> <button>Next</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Orders;

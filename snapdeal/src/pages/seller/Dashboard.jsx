import { Link } from "react-router";
import "./Dashboard.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const Dashboard = () => {
  return (
    <div className="seller-dashboard">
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
            <li className="active">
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
          <section className="content">
            <div className="page-header">
              <div>
                <h1>Dashboard</h1>
                <p>Track sales, orders and business performance.</p>
              </div>
              <button className="download-btn">Download Report</button>
            </div>
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div>
                  <span>Total Revenue</span>
                  <h2>₹4,82,560</h2>
                  <p className="up">↑ 12.4% this month</p>
                </div>
              </div>
              <div className="stat-card">
                <div>
                  <span>Total Orders</span>
                  <h2>1,248</h2>
                  <p className="up">↑ 8.1% this month</p>
                </div>
              </div>
              <div className="stat-card">
                <div>
                  <span>Products Listed</span>
                  <h2>326</h2>
                  <p className="up">↑ 21 new products</p>
                </div>
              </div>
              <div className="stat-card">
                <div>
                  <span>Pending Payments</span>
                  <h2>₹58,220</h2>
                  <p className="down">↓ Next payout tomorrow</p>
                </div>
              </div>
            </div>
            {/* Chart + Inventory */}
            <div className="dashboard-row">
              <div className="sales-card">
                <div className="card-header">
                  <h3>Sales Overview</h3>
                  <select>
                    <option>Last 7 Days</option>
                    <option>Last Month</option>
                  </select>
                </div>
                <div className="chart">
                  <div className="chart-bars">
                    <div className="bar" style={{ height: "90px" }}>
                      <span>Mon</span>
                    </div>
                    <div className="bar" style={{ height: "140px" }}>
                      <span>Tue</span>
                    </div>
                    <div className="bar" style={{ height: "110px" }}>
                      <span>Wed</span>
                    </div>
                    <div className="bar" style={{ height: "180px" }}>
                      <span>Thu</span>
                    </div>
                    <div className="bar" style={{ height: "160px" }}>
                      <span>Fri</span>
                    </div>
                    <div className="bar" style={{ height: "220px" }}>
                      <span>Sat</span>
                    </div>
                    <div className="bar" style={{ height: "190px" }}>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="inventory-card">
                <h3>Inventory Alerts</h3>
                <div className="alert-item">
                  <span>Wireless Mouse</span> <b>5 Left</b>
                </div>
                <div className="alert-item">
                  <span>Gaming Keyboard</span> <b>3 Left</b>
                </div>
                <div className="alert-item">
                  <span>USB Hub</span> <b>7 Left</b>
                </div>
                <div className="alert-item">
                  <span>Bluetooth Speaker</span> <b>2 Left</b>
                </div>
              </div>
            </div>
            {/* Recent Orders */}
            <div className="table-card">
              <div className="table-header">
                <h3>Recent Orders</h3>
                <a href="#">View All</a>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#10231</td>
                    <td>Amit Sharma</td>
                    <td>Bluetooth Speaker</td>
                    <td>₹2,499</td>
                    <td>
                      <span className="status delivered">Delivered</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#10232</td>
                    <td>Rahul Singh</td>
                    <td>Wireless Mouse</td>
                    <td>₹899</td>
                    <td>
                      <span className="status shipped">Shipped</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#10233</td>
                    <td>Neha Patel</td>
                    <td>Gaming Keyboard</td>
                    <td>₹3,299</td>
                    <td>
                      <span className="status processing">Processing</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#10234</td>
                    <td>Priya Verma</td>
                    <td>USB Hub</td>
                    <td>₹799</td>
                    <td>
                      <span className="status delivered">Delivered</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

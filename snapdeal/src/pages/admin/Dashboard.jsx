import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">AdminHub</div>
        <nav>
          <a href="#" className="nav-link active">
            <span>📊</span> Dashboard
          </a>{" "}
          <a href="#" className="nav-link">
            <span>📦</span> Orders
          </a>{" "}
          <a href="#" className="nav-link">
            <span>🛍</span> Products
          </a>{" "}
          <a href="#" className="nav-link">
            <span>🏪</span> Sellers
          </a>{" "}
          <a href="#" className="nav-link">
            <span>👥</span> Customers
          </a>{" "}
          <a href="#" className="nav-link">
            <span>💳</span> Payments
          </a>{" "}
          <a href="#" className="nav-link">
            <span>📈</span> Reports
          </a>{" "}
          <a href="#" className="nav-link">
            <span>⚙️</span> Settings
          </a>
        </nav>
        <div className="logout-section">
          <a href="#" className="logout-btn">
            🚪 Logout
          </a>
        </div>
      </aside>
      {/* Navbar */}
      <header className="navbar">
        <div className="nav-left">
          <button className="menu-btn">☰</button>
          <div className="search-box">
            <input type="text" placeholder="Search..." />
          </div>
        </div>
        <div className="nav-right">
          <button className="icon-btn">🔔</button>{" "}
          <button className="icon-btn">✉️</button>{" "}
          <button className="icon-btn">⚙️</button>
          <div className="admin-profile">
            <img src="https://i.pravatar.cc/100?img=12" alt="" />
            <div>
              <strong>Rakesh</strong>
              <p>Super Admin</p>
            </div>
          </div>
        </div>
      </header>
      {/* Content */}
      <main className="content">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Welcome back, Admin.</p>
        </div>
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Total Revenue</h4>
            <h2>₹12.4 Cr</h2>
          </div>
          <div className="stat-card">
            <h4>Total Orders</h4>
            <h2>12,845</h2>
          </div>
          <div className="stat-card">
            <h4>Total Sellers</h4>
            <h2>2,341</h2>
          </div>
          <div className="stat-card">
            <h4>Total Customers</h4>
            <h2>58,230</h2>
          </div>
        </div>
        {/* Chart */}
        <div className="chart-card">Revenue Analytics Chart</div>
        {/* Bottom Section */}
        <div className="dashboard-row">
          <div className="table-card">
            <div className="table-header">
              <h3>Recent Orders</h3>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD1001</td>
                  <td>Rahul Sharma</td>
                  <td>₹4,999</td>
                  <td>Delivered</td>
                </tr>
                <tr>
                  <td>#ORD1002</td>
                  <td>Amit Kumar</td>
                  <td>₹2,499</td>
                  <td>Processing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="seller-card">
            <h3>Top Sellers</h3>
            <div className="seller-item">
              <span>Tech Store</span> <strong>₹14.2L</strong>
            </div>
            <div className="seller-item">
              <span>Fashion Hub</span> <strong>₹11.8L</strong>
            </div>
            <div className="seller-item">
              <span>Mobile World</span> <strong>₹9.6L</strong>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

import { Link } from "react-router";
import "./AllProducts.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const AllProducts = () => {
  return (
    <div className="seller-all-products">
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
                <h1>Products</h1>
                <p>Manage your product catalog.</p>
              </div>
              <button className="add-product-btn">+ Add Product</button>
            </div>
            {/* Filters */}
            <div className="products-toolbar">
              <input
                type="text"
                placeholder="Search Product..."
                className="search-product"
              />{" "}
              <select>
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>{" "}
              <select>
                <option>All Status</option>
                <option>Active</option>
                <option>Out of Stock</option>
              </select>
            </div>
            {/* Products Table */}
            <div className="table-card">
              <div className="table-header">
                <h3>All Products</h3>
                <a href="#">Export Products</a>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img
                          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200"
                          alt=""
                        />
                        <div className="product-info">
                          <strong>Nike Air Max</strong>
                          <p>SKU: NK001</p>
                        </div>
                      </div>
                    </td>
                    <td>Shoes</td>
                    <td>₹4,999</td>
                    <td>126</td>
                    <td>
                      <span className="active-status">Active</span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="action-btn">View</button>{" "}
                        <button className="action-btn edit">Edit</button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img
                          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
                          alt=""
                        />
                        <div className="product-info">
                          <strong>Nike Air Max</strong>
                          <p>SKU: NK001</p>
                        </div>
                      </div>
                    </td>
                    <td>Electronics</td>
                    <td>₹2,499</td>
                    <td>54</td>
                    <td>
                      <span className="active-status">Active</span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="action-btn">View</button>{" "}
                        <button className="action-btn edit">Edit</button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img
                          src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200"
                          alt=""
                        />
                        <div className="product-info">
                          <strong>Nike Air Max</strong>
                          <p>SKU: NK001</p>
                        </div>
                      </div>
                    </td>
                    <td>Bags</td>
                    <td>₹1,299</td>
                    <td>0</td>
                    <td>
                      <span className="out-stock">Out of Stock</span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="action-btn">View</button>{" "}
                        <button className="action-btn edit">Edit</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <button>Previous</button>{" "}
              <button className="active-page">1</button> <button>2</button>{" "}
              <button>3</button> <button>Next</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AllProducts;

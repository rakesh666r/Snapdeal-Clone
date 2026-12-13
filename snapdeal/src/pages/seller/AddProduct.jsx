import { Link } from "react-router";
import "./AddProduct.css";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const AddProduct = () => {
  return (
    <div className="seller-add-product">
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
                <h1>Add Product</h1>
                <p>Create and publish a new product listing.</p>
              </div>
              <button className="publish-btn">Publish Product</button>
            </div>
            <form className="product-form" onSubmit={(e) => e.preventDefault()}>
              {/* Product Information */}
              <div className="form-card">
                <h3>Product Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Product Name</label>{" "}
                    <input type="text" placeholder="Enter product name" />
                  </div>
                  <div className="form-group">
                    <label>Brand</label>{" "}
                    <input type="text" placeholder="Brand name" />
                  </div>
                  <div className="form-group">
                    <label>Category</label>{" "}
                    <select>
                      <option>Select Category</option>
                      <option>Electronics</option>
                      <option>Fashion</option>
                      <option>Home &amp; Kitchen</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>SKU</label>{" "}
                    <input type="text" placeholder="Product SKU" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>{" "}
                  <textarea
                    rows="6"
                    placeholder="Enter product description"
                  ></textarea>
                </div>
              </div>
              {/* Pricing */}
              <div className="form-card">
                <h3>Pricing</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Selling Price</label>{" "}
                    <input type="number" placeholder="₹" />
                  </div>
                  <div className="form-group">
                    <label>MRP</label> <input type="number" placeholder="₹" />
                  </div>
                  <div className="form-group">
                    <label>Discount (%)</label>{" "}
                    <input type="number" placeholder="%" />
                  </div>
                  <div className="form-group">
                    <label>Tax (%)</label>{" "}
                    <input type="number" placeholder="%" />
                  </div>
                </div>
              </div>
              {/* Inventory */}
              <div className="form-card">
                <h3>Inventory</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Stock Quantity</label> <input type="number" />
                  </div>
                  <div className="form-group">
                    <label>Minimum Stock Alert</label> <input type="number" />
                  </div>
                  <div className="form-group">
                    <label>Weight (Kg)</label> <input type="text" />
                  </div>
                  <div className="form-group">
                    <label>Dimensions</label>{" "}
                    <input type="text" placeholder="L x W x H" />
                  </div>
                </div>
              </div>
              {/* Product Images */}
              <div className="form-card">
                <h3>Product Images</h3>
                <div className="upload-box">
                  <div className="upload-icon">📷</div>
                  <h4>Upload Product Images</h4>
                  <p>Drag &amp; Drop Images Here</p>
                  <button type="button" className="browse-btn">
                    Browse Files
                  </button>
                </div>
              </div>
              {/* Product Attributes */}
              <div className="form-card">
                <h3>Attributes</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Color</label> <input type="text" />
                  </div>
                  <div className="form-group">
                    <label>Size</label> <input type="text" />
                  </div>
                  <div className="form-group">
                    <label>Material</label> <input type="text" />
                  </div>
                  <div className="form-group">
                    <label>Warranty</label> <input type="text" />
                  </div>
                </div>
              </div>
              {/* Actions */}
              <div className="form-actions">
                <button type="button" className="draft-btn">
                  Save Draft
                </button>{" "}
                <button type="submit" className="publish-btn">
                  Publish Product
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AddProduct;

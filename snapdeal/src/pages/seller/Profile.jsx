import { Link } from "react-router";
import "./Profile.css";
import imgImg3367 from "../../assets/seller/profile/IMG_3367.jpg";
import imgSdlogo from "../../assets/logo/sdLogo.webp";

const Profile = () => {
  return (
    <div className="seller-profile">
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
            <li className="active">
              <a href="#">
                <i className="fa-regular fa-user"></i> Profile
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
                <h1>Profile</h1>
                <p>Manage your account information.</p>
              </div>
            </div>
            <div className="profile-grid">
              {/* Left */}
              <div className="profile-card">
                <div className="profile-top">
                  <img src={imgImg3367} alt="" />
                  <h2>Rakesh Yadav</h2>
                  <p>Seller Account</p>
                  <button>Edit Profile Photo</button>
                </div>
              </div>
              {/* Right */}
              <div className="details-card">
                <h3>Personal Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>{" "}
                    <input type="text" defaultValue="Rakesh Yadav" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>{" "}
                    <input type="email" defaultValue="rakesh@gmail.com" />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number</label>{" "}
                    <input type="text" defaultValue="+91 9876543210" />
                  </div>
                  <div className="form-group">
                    <label>City</label>{" "}
                    <input type="text" defaultValue="Mumbai" />
                  </div>
                </div>
              </div>
            </div>
            {/* Store Information */}
            <div className="info-card">
              <h3>Store Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Store Name</label>{" "}
                  <input type="text" defaultValue="Rakesh Store" />
                </div>
                <div className="form-group">
                  <label>Store Category</label>{" "}
                  <input type="text" defaultValue="Fashion" />
                </div>
                <div className="form-group">
                  <label>GST Number</label>{" "}
                  <input type="text" defaultValue="22ABCDE1234F1Z5" />
                </div>
                <div className="form-group">
                  <label>PAN Number</label>{" "}
                  <input type="text" defaultValue="ABCDE1234F" />
                </div>
              </div>
            </div>
            {/* Bank Information */}
            <div className="info-card">
              <h3>Bank Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Bank Name</label>{" "}
                  <input type="text" defaultValue="State Bank of India" />
                </div>
                <div className="form-group">
                  <label>Account Number</label>{" "}
                  <input type="text" defaultValue="XXXXXX4567" />
                </div>
                <div className="form-group">
                  <label>IFSC Code</label>{" "}
                  <input type="text" defaultValue="SBIN0001234" />
                </div>
                <div className="form-group">
                  <label>Account Type</label>{" "}
                  <input type="text" defaultValue="Current Account" />
                </div>
              </div>
            </div>
            {/* Security */}
            <div className="info-card">
              <h3>Change Password</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Current Password</label> <input type="password" />
                </div>
                <div className="form-group">
                  <label>New Password</label> <input type="password" />
                </div>
                <div className="form-group">
                  <label>Confirm Password</label> <input type="password" />
                </div>
              </div>
            </div>
            <div className="save-section">
              <button className="save-btn">Save Changes</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Profile;

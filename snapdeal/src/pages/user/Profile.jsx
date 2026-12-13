import "./Profile.css";
import imgAccountBalanceWallet24Dp666 from "../../assets/icons/ui/account_balance_wallet_24dp_666.svg";
import imgDescription24Dp666 from "../../assets/icons/ui/description_24dp_666.svg";
import imgPerson24Dp666 from "../../assets/icons/ui/person_24dp_666.svg";
import imgPerson35DpFff from "../../assets/icons/ui/person_35dp_FFF.svg";

const Profile = () => {
  return (
    <div className="page-profile">
      <div className="container">
        <div className="breadcrumb">
          <span className="crumb">Home</span> <span className="slash">/</span>{" "}
          <span className="crumb">My Account</span>{" "}
          <span className="slash">/</span>{" "}
          <span className="currentPage">My Cards</span>
        </div>
        <div className="main">
          <div className="sidebar">
            <h2>MY ACCOUNT</h2>
            <div className="userSection">
              <div className="userIcon">
                <img
                  src={imgPerson35DpFff}
                  style={{
                    alignSelf: "center",
                    justifySelf: "center",
                    display: "flex",
                    marginTop: "5px",
                  }}
                />
              </div>
              <div>
                <p className="userName">Rakesh Singh</p>
                <p className="userEmail">rakeshsingh89012@gmail.c...</p>
              </div>
            </div>
            <div className="deviceBox">
              You might be logged in on other devices. To sign out from all
              devices <span style={{ cursor: "pointer" }}>CLICK HERE</span>
            </div>
            <hr />
            <div className="menuBlock">
              <div className="menuHeading">
                <div className="menuIcon">
                  <img src={imgDescription24Dp666} alt="" />
                </div>
                <span>ORDERS</span>
              </div>
              <a href="#">Orders</a>
            </div>
            <hr />
            <div className="menuBlock">
              <div className="menuHeading">
                <div className="menuIcon">
                  <img src={imgPerson24Dp666} alt="" />
                </div>
                <span>PROFILE</span>
              </div>
              <a href="#">Saved Addresses</a>{" "}
              <a href="#" className="activeLink">
                Saved Cards
              </a>{" "}
              <a href="#">Change Password</a>
            </div>
            <hr />
            <div className="menuBlock">
              <div className="menuHeading">
                <div className="menuIcon">
                  <img src={imgAccountBalanceWallet24Dp666} alt="" />
                </div>
                <span>PAYMENTS</span>
              </div>
              <a href="#">E-Gift Voucher Balance</a>
            </div>
          </div>
          {/* Right Section */}
          <div className="content">
            <div className="section">
              <h3>SAVED CARDS</h3>
              <div className="borderLine"></div>
              <div className="emptyText">You do not have any saved cards</div>
            </div>
            <div className="section">
              <h3>SAVED VPAs</h3>
              <div className="borderLine"></div>
              <div className="emptyText">You have no saved VPAs</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import "./Payment.css";
import imgAccountCircle20Dp999999Fill0Wght400Grad0 from "../../assets/seller/icons/account_circle_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgAssignment24Dp999999Fill0Wght400Grad0Ops from "../../assets/seller/icons/assignment_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";
import imgCalendarMonth24DpB7B7B7Fill0Wght400Grad0 from "../../assets/seller/icons/calendar_month_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg";
import imgCampaign20Dp999999Fill0Wght400Grad0Opsz2 from "../../assets/seller/icons/campaign_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgCreateNewFolder16Dp87CeebFill0Wght400Gra from "../../assets/seller/icons/create_new_folder_16dp_87CEEB_FILL0_wght400_GRAD0_opsz20.svg";
import imgCurrencyRupee16DpFffFill0Wght400Grad0Ops from "../../assets/seller/icons/currency_rupee_16dp_FFF_FILL0_wght400_GRAD0_opsz20.svg";
import imgDashboard24Dp999999Fill0Wght400Grad0Opsz from "../../assets/seller/icons/dashboard_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";
import imgDeployedCode24Dp999999Fill0Wght400Grad0O from "../../assets/seller/icons/deployed_code_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";
import imgDescription30DpFfffffFill0Wght400Grad0Op from "../../assets/seller/icons/description_30dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import imgFinanceMode24Dp999999Fill0Wght400Grad0Op from "../../assets/seller/icons/finance_mode_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";
import imgHelp20Dp999999Fill0Wght400Grad0Opsz20 from "../../assets/seller/icons/help_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgInfo20Dp666666Fill0Wght400Grad0Opsz20 from "../../assets/seller/icons/info_20dp_666666_FILL0_wght400_GRAD0_opsz20.svg";
import imgKeyboardArrowDown16Dp999999Fill0Wght400G from "../../assets/seller/icons/keyboard_arrow_down_16dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgKeyboardArrowDown30DpFfffffFill0Wght400G from "../../assets/seller/icons/keyboard_arrow_down_30dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg";
import imgMoreVert30Dp666666Fill0Wght400Grad0Opsz2 from "../../assets/seller/icons/more_vert_30dp_666666_FILL0_wght400_GRAD0_opsz24.svg";
import imgNotifications20Dp999999Fill0Wght400Grad0 from "../../assets/seller/icons/notifications_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgOnlineCardPaymentConceptEasy260Nw1306465 from "../../assets/seller/payment/online-card-payment-concept-easy-260nw-1306465417.webp";
import imgSearch20Dp999999Fill0Wght400Grad0Opsz20 from "../../assets/seller/icons/search_20dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgShowChart16Dp999999Fill0Wght400Grad0Opsz from "../../assets/seller/icons/show_chart_16dp_999999_FILL0_wght400_GRAD0_opsz20.svg";
import imgSnapdealLogoNew from "../../assets/logo/Snapdeal_Logo_new.png";
import imgTrolley24Dp999999Fill0Wght400Grad0Opsz24 from "../../assets/seller/icons/trolley_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";
import imgWarning24Dp999999Fill0Wght400Grad0Opsz24 from "../../assets/seller/icons/warning_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg";

const Payment = () => {
  return (
    <div className="seller-payment">
      <div className="sidebar">
        <div className="logo">
          <img
            style={{ height: "42px", width: "42px" }}
            src={imgSnapdealLogoNew}
            alt=""
          />
        </div>
        <div className="sicon">
          <img src={imgDashboard24Dp999999Fill0Wght400Grad0Opsz} alt="" />
        </div>
        <div className="sicon">
          <img src={imgTrolley24Dp999999Fill0Wght400Grad0Opsz24} alt="" />
        </div>
        <div className="sicon">
          <img src={imgAssignment24Dp999999Fill0Wght400Grad0Ops} alt="" />
        </div>
        <div className="sicon">
          <img
            style={{
              height: "25px",
              width: "25px",
              marginTop: "-4px",
              marginLeft: "-1px",
            }}
            src={imgDeployedCode24Dp999999Fill0Wght400Grad0O}
            alt=""
          />
        </div>
        <div className="active">
          <img
            style={{
              height: "18px",
              width: "18px",
              border: "1px solid #fff",
              borderRadius: "6px",
              height: "22px",
              width: "22px",
            }}
            src={imgCurrencyRupee16DpFffFill0Wght400Grad0Ops}
            alt=""
          />
        </div>
        <div className="sicon">
          <img
            style={{
              border: "2px solid #999999",
              borderRadius: "6px",
              height: "22px",
              width: "22px",
              marginTop: "6px",
            }}
            src={imgShowChart16Dp999999Fill0Wght400Grad0Opsz}
            alt=""
          />
        </div>
        <div className="sicon">
          <img src={imgFinanceMode24Dp999999Fill0Wght400Grad0Op} alt="" />
        </div>
        <div className="sicon">
          <img src={imgWarning24Dp999999Fill0Wght400Grad0Opsz24} alt="" />
        </div>
      </div>
      <div className="topbar">
        <div>
          <b>Payments</b>
          <br />
          <span style={{ color: "#777" }}>Payments/Dashboard</span>
        </div>
        <div className="topbar-right">
          <div className="nav-item">
            <div className="nav-icon">
              <img src={imgNotifications20Dp999999Fill0Wght400Grad0} alt="" />
            </div>
            <span>Notifications</span>
            <div className="arrow-box">
              <img src={imgKeyboardArrowDown16Dp999999Fill0Wght400G} alt="" />
            </div>
          </div>
          <div className="nav-item">
            <div className="nav-icon">
              <img src={imgCampaign20Dp999999Fill0Wght400Grad0Opsz2} alt="" />
            </div>
            <span>Announcements</span>
          </div>
          <div className="nav-item">
            <div className="nav-icon">
              <img src={imgHelp20Dp999999Fill0Wght400Grad0Opsz20} alt="" />
            </div>
            <span>Seller Help</span>
          </div>
          <div className="nav-item">
            <div className="nav-icon account-icon">
              <img src={imgAccountCircle20Dp999999Fill0Wght400Grad0} alt="" />
            </div>
            <span>Accounts</span>
            <div className="arrow-box">
              <img src={imgKeyboardArrowDown16Dp999999Fill0Wght400G} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="main">
        <div className="card searchRow">
          <h3>Dashboard</h3>
          <div className="searchWrap">
            <div className="search-container">
              <div className="search-icon">
                <img
                  src={imgSearch20Dp999999Fill0Wght400Grad0Opsz20}
                  alt="search"
                  width="18"
                />
              </div>
              <input
                type="text"
                placeholder="Search Order/Sub Order"
                className="search-input"
              />
            </div>
            <div className="download-section">
              <button className="download-btn">
                <div className="download-left">
                  <span className="download-file-icon">
                    <img
                      src={imgDescription30DpFfffffFill0Wght400Grad0Op}
                      alt=""
                    />
                  </span>
                  <div className="download-text">
                    <div className="download-title">Download</div>
                    <div className="download-subtitle">
                      Commission, payment &amp; GST Reports
                    </div>
                  </div>
                </div>
                <span className="download-arrow">
                  <img
                    src={imgKeyboardArrowDown30DpFfffffFill0Wght400G}
                    alt=""
                  />
                </span>
              </button>
              <div className="download-menu">
                <img src={imgMoreVert30Dp666666Fill0Wght400Grad0Opsz2} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="card summary">
          <h3>
            Total Payments Credited in Current Financial Year{" "}
            <img
              src={imgInfo20Dp666666Fill0Wght400Grad0Opsz20}
              width="15px"
              style={{ marginBottom: "-1.5px" }}
            />{" "}
            <span className="badge-yellow">FY 2025-26</span>
          </h3>
          <div className="summaryBoxes">
            <div className="box b1">
              <div>
                Net Order Amount{" "}
                <img
                  src={imgInfo20Dp666666Fill0Wght400Grad0Opsz20}
                  width="15px"
                  style={{ marginBottom: "-1.5px" }}
                />
              </div>
              <div className="amount">₹3,56,52,558.23</div>
            </div>
            <div className="eq">−</div>
            <div className="box b2">
              <div>
                Deductions{" "}
                <img
                  src={imgInfo20Dp666666Fill0Wght400Grad0Opsz20}
                  width="15px"
                  style={{ marginBottom: "-1.5px" }}
                />
              </div>
              <div className="amount">₹41,76,203.7</div>
            </div>
            <div className="eq">=</div>
            <div className="total-credit-wrapper">
              <div className="total-credit-box">
                <div className="total-credit-content">
                  <h4>
                    Total Amount Credited{" "}
                    <img
                      src={imgInfo20Dp666666Fill0Wght400Grad0Opsz20}
                      width="15"
                      style={{ marginBottom: "-2px" }}
                    />
                  </h4>
                  <h1>₹3,14,76,354.53</h1>
                </div>
              </div>
              <div className="credit-image">
                <img src={imgOnlineCardPaymentConceptEasy260Nw1306465} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid">
          <div className="card panel">
            <h3>
              Monthly Payments Credited{" "}
              <span className="badge-yellow">July 2025</span>
            </h3>
            <div className="bigamt">₹64,31,073.62</div>
            <div className="monthly-details-row">
              <div className="monthly-change">
                -34.14%{" "}
                <span style={{ color: "#888", fontWeight: "500" }}>
                  from last month
                </span>
              </div>
              <div className="view-details-btn">View Monthly Details</div>
            </div>
            <div className="card-divider"></div>
            <div className="section-info">
              <div className="section-title">Previous Payments</div>
              <div className="section-subtitle">
                Breakdown of last 3 payments
              </div>
            </div>
            <div className="tags">
              <div
                className="tag"
                style={{ color: "lightskyblue", border: "1px solid skyblue" }}
              >
                30 Jul 2025
              </div>
              <div className="tag">29 Jul 2025</div>
              <div className="tag">28 Jul 2025</div>
            </div>
            <div className="chartArea">
              <div className="donut">
                <div className="center">
                  <div className="chart-amount">₹2,84,705.98</div>
                  <div className="chart-label">Credited on</div>
                  <div className="chart-date">30 Jul 2025</div>
                  <div className="chart-link">View Details</div>
                </div>
              </div>
            </div>
          </div>
          <div className="card panel">
            <h3>Next Two Payments</h3>
            <div className="bigamt">₹6,79,167.68</div>
            <div className="right-actions-row">
              <div className="right-empty-space"></div>
              <div className="right-buttons">
                <button className="right-btn">
                  View Value of Active Order
                </button>{" "}
                <button className="right-btn">
                  <span>Generate Reports</span>{" "}
                  <span className="btn-svg">
                    <img
                      src={imgCreateNewFolder16Dp87CeebFill0Wght400Gra}
                      alt=""
                      width="24px"
                      height="24px"
                    />
                  </span>
                </button>
              </div>
            </div>
            <div className="right-divider"></div>
            <div className="section-info">
              <div className="section-title">Upcoming Payments</div>
              <div className="section-subtitle">
                Breakdown of your next 2 payments
              </div>
            </div>
            <div className="tags">
              <div
                className="tag"
                style={{ color: "lightskyblue", border: "1px solid skyblue" }}
              >
                31 Jul 2025
              </div>
              <div className="tag">01 Aug 2025</div>
            </div>
            <div className="chartArea">
              <div className="donut">
                <div className="center">
                  <div className="chart-amount">₹3,17,482.21</div>
                  <div className="chart-label">Receivable on</div>
                  <div className="chart-date">31 Jul 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card overtime-card">
          {/* TOP */}
          <div className="overtime-top">
            <div>
              <h3 className="overtime-title">Payments Overtime</h3>
              <p className="overtime-subtitle">
                This graph shows the payment details for the 37 days
              </p>
            </div>
            <div className="date-range-box">
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <img src={imgCalendarMonth24DpB7B7B7Fill0Wght400Grad0} />{" "}
                <span style={{ fontSize: "14px" }}>Select Date Range</span>
              </div>
              <img
                src={imgKeyboardArrowDown16Dp999999Fill0Wght400G}
                width="24"
              />
            </div>
          </div>
          <div className="graph-wrapper">
            <div className="y-axis">
              <span>₹12,50,000</span> <span>₹10,00,000</span>{" "}
              <span>₹7,50,000</span> <span>₹5,00,000</span>{" "}
              <span>₹2,50,000</span> <span>₹0</span>
            </div>
            <div className="chart-area">
              <div className="grid-line"></div>
              <div className="grid-line"></div>
              <div className="grid-line"></div>
              <div className="grid-line"></div>
              <div className="grid-line"></div>
              <svg className="chart-svg" viewBox="0 0 1400 320">
                {/* Green Line */}
                <polyline
                  points={
                    "\n                20,220\n                60,245\n                100,250\n                140,280\n                180,160\n                220,275\n                260,70\n                300,235\n                340,250\n                380,248\n                420,280\n                460,225\n                500,245\n                540,248\n                580,355\n                620,270\n                660,275\n                700,160\n                740,275\n                780,273\n                820,220\n                860,150\n                900,20\n                940,270\n                980,235\n                "
                  }
                  className="green-path"
                />
                {/* Green Dots */}
                <circle cx="20" cy="220" r="6" />
                <circle cx="60" cy="245" r="6" />
                <circle cx="100" cy="250" r="6" />
                <circle cx="140" cy="280" r="6" />
                <circle cx="180" cy="160" r="6" />
                <circle cx="220" cy="275" r="6" />
                <circle cx="260" cy="70" r="6" />
                <circle cx="300" cy="235" r="6" />
                <circle cx="340" cy="250" r="6" />
                <circle cx="380" cy="248" r="6" />
                <circle cx="420" cy="280" r="6" />
                <circle cx="460" cy="225" r="6" />
                <circle cx="500" cy="245" r="6" />
                <circle cx="540" cy="248" r="6" />
                <circle cx="580" cy="355" r="6" />
                <circle cx="620" cy="270" r="6" />
                <circle cx="660" cy="275" r="6" />
                <circle cx="700" cy="160" r="6" />
                <circle cx="740" cy="275" r="6" />
                <circle cx="780" cy="273" r="6" />
                <circle cx="820" cy="220" r="6" />
                <circle cx="860" cy="150" r="6" />
                <circle cx="900" cy="20" r="6" />
                <circle cx="940" cy="270" r="6" />
                <circle cx="980" cy="235" r="6" />
                {/* Grey Future Line */}
                <polyline
                  points={
                    "\n                1020,305\n                1070,304\n                1120,303\n                1170,315\n                1220,315\n                1270,350\n                "
                  }
                  className="grey-path"
                />
                <circle cx="1020" cy="305" r="5" className="grey-dot" />
                <circle cx="1070" cy="304" r="5" className="grey-dot" />
                <circle cx="1120" cy="303" r="5" className="grey-dot" />
                <circle cx="1170" cy="315" r="5" className="grey-dot" />
                <circle cx="1220" cy="315" r="5" className="grey-dot" />
                <circle cx="1270" cy="350" r="5" className="grey-dot" />
              </svg>
              <div className="date-row">
                <span>24/06</span> <span>25/06</span> <span>26/06</span>{" "}
                <span>27/06</span> <span>30/06</span> <span>01/07</span>{" "}
                <span>04/07</span> <span>07/07</span> <span>08/07</span>{" "}
                <span>09/07</span> <span>10/07</span> <span>11/07</span>{" "}
                <span>14/07</span> <span>15/07</span> <span>16/07</span>{" "}
                <span>17/07</span> <span>18/07</span> <span>21/07</span>{" "}
                <span>22/07</span> <span>23/07</span> <span>24/07</span>{" "}
                <span>25/07</span> <span>28/07</span> <span>29/07</span>{" "}
                <span>30/07</span> <span>31/07</span> <span>01/08</span>{" "}
                <span>02/08</span> <span>03/08</span> <span>04/08</span>{" "}
                <span>05/08</span>
              </div>
            </div>
          </div>
          {/* LEGEND */}
          <div className="graph-legend">
            <div className="legend-item">
              <span className="legend-green"></span> Payments Received
            </div>
            <div className="legend-item">
              <span className="legend-grey"></span> Payments You Will Receive
            </div>
          </div>
          <div className="highcharts-text">Highcharts.com</div>
        </div>
      </div>
      <div className="help">
        <div className="help-logo">
          <img src={imgSnapdealLogoNew} alt="" />
        </div>
        <div className="help-text">HELP</div>
      </div>
    </div>
  );
};

export default Payment;

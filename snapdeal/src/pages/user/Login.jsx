import { Link } from "react-router";
import "./Login.css";
import imgSnapdealLogoWine from "../../assets/logo/Snapdeal-Logo.wine.svg";

const Login = () => {
  return (
    <div className="page-login">
      <div className="container">
        <img src={imgSnapdealLogoWine} alt="Snapdeal Logo" className="logo" />
        <form id="loginForm" onSubmit={(e) => e.preventDefault()}>
          <input type="email" id="email" placeholder="Email" required />{" "}
          <input
            type="password"
            id="password"
            placeholder="Password"
            required
          />{" "}
          <button type="submit">Login</button>
          <p id="message" style={{ marginTop: "15px", fontSize: "16px" }}></p>
        </form>
        <p className="forgot">Forgot your password?</p>
        <p className="signup">
          Don't have an account?{" "}
          <Link to="/register">
            <b>Create account</b>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

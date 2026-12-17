import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { login } from "../../../redux/authSlice";
import "./Login.css";
import api from "/src/config/AxiosConfig.js";
import imgSnapdealLogoWine from "../../assets/logo/Snapdeal-Logo.wine.svg";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  console.log(loginData);

  const handleChange = (event) => {
    setLoginData({ ...loginData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/login", loginData);
      if (response.data.success) {
        dispatch(login(response.data.user));
        toast.success(response.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      console.log(error, "error");
    }
  };

  return (
    <div className="page-login">
      <div className="container">
        <img src={imgSnapdealLogoWine} alt="Snapdeal Logo" className="logo" />
        <form id="loginForm" onSubmit={handleSubmit}>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />{" "}
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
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

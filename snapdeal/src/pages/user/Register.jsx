import { Link } from "react-router";
import { toast } from "react-hot-toast";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import "./Register.css";
import api from "/src/config/AxiosConfig.js";

const Register = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [userName, setUserName] = useState("");
  console.log(userName, "userName");
  const [userEmail, setUserEmail] = useState("");
  console.log(userEmail, "userEmail");
  const [userPassword, setUserPassword] = useState("");
  console.log(userPassword, "userPassword");
  const [userConfirmPassword, setUserConfirmPassword] = useState("");
  console.log(userConfirmPassword, "userConfirmPassword");
  const [userRole, setUserRole] = useState("");
  console.log(userRole, "userRole");

  async function handleSubmit(event) {
    event.preventDefault();
    if (userConfirmPassword !== userPassword) {
      return toast.error("Passwords do not match. Please try again.");
    }
    try {
      const response = await api.post("/auth/register", {
        name: userName,
        email: userEmail,
        password: userPassword,
        role: userRole,
      });
      if (response.data.success == true) {
          console.log("1. Registration successful");
        toast.success(response.data.message);
        navigate("/login");
         console.log("2. Navigate executed");
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error, "error");
    }
  }
  return (
    <div className="page-register">
      <div className="container">
        <h2 className="logo">Create Your Account</h2>
        <form id="registerForm" onSubmit={handleSubmit}>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            required
            onChange={(event) => setUserName(event.target.value)}
          />{" "}
          <select
            onChange={(event) => setUserRole(event.target.value)}
            id="role"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Role
            </option>
            <option value="user">User</option>
            <option value="seller">Seller</option>
            <option value="Admin">Admin</option>
          </select>{" "}
          <input
            type="email"
            id="email"
            placeholder="Email"
            required
            onChange={(event) => setUserEmail(event.target.value)}
          />{" "}
          <input
            type="password"
            id="password"
            placeholder="Create Password"
            required
            onChange={(event) => setUserPassword(event.target.value)}
          />{" "}
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirm Password"
            required
            onChange={(event) => setUserConfirmPassword(event.target.value)}
          />{" "}
          <button type="submit">Register</button>
          <p id="message" style={{ marginTop: "15px", fontSize: "16px" }}></p>
          <label>
            By registering, you agree <a href="#">terms and conditions</a>
          </label>
        </form>
        <p className="signup">
          Already have an account?{" "}
          <Link to="/login">
            <b>Login</b>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

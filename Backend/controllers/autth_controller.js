import UserSchema from "../models/user_schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerController = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res
        .status(404)
        .json({ success: false, message: "All feilds are required" });
    }

    const isEmailExists = await UserSchema.findOne({ email: email });
    if (isEmailExists) {
      return res
        .status(404)
        .json({ success: false, message: "Email is already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserSchema.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res
      .status(201)
      .json({ sucess: true, message: "registered successfully" });
  } catch (error) {
    return res.status(500).json({ error, success: false });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await UserSchema.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid Email or Password" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password" });
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET);

    res.cookie("authToken", token);

    return res.status(200).json({ success: true, message: "Login successful" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    console.log(req.user);
    return res.status(200).json({
      sucess: true,
      user: { name: req.user.name, email: req.user.email },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

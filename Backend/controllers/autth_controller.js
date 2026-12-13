import UserSchema from "../models/user_schema.js";
import bcrypt from "bcrypt";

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

import jwt from "jsonwebtoken";
import UserSchema from "../models/user_schema.js";
export const tokenDecoder = async (req, res, next) => {
  try {
    const token = req.cookies?.authToken;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized.." });
    }
    const decodedData = await jwt.verify(token, process.env.JWT_SECRET);
    console.log(decodedData);
    const isUserExists = await UserSchema.findOne({ email: decodedData.email });
    if (!isUserExists) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found." });
    }
    req.user = isUserExists;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false });
  }
};

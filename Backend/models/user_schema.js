import { model, Schema } from "mongoose";

const userSchema = Schema({
  name: { type: String, require: true },
  email: { type: String, require: true, unique: true },
  password: { type: String, require: true },
  role: { type: String, default: "user", enum: ["user", "seller", "admin"] },
  profilePic: { type: String, default: "" },
});

const UserSchema =model("users", userSchema);



export default UserSchema;
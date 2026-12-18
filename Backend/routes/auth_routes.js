import { Router } from "express";
import { tokenDecoder } from "../middlewares/auth_middleware.js";
import {
  loginController,
  registerController,
  getCurrentUser,
  logoutController,
} from "../controllers/autth_controller.js";

const AuthRouter = Router();

AuthRouter.post("/register", registerController);
AuthRouter.post("/login", loginController);
AuthRouter.post("/logout", logoutController);
AuthRouter.get("/get-current-user", tokenDecoder, getCurrentUser);

export default AuthRouter;

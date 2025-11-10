import { Router } from "express";
import { authController } from "../controllers/auth.controller";

const auth = Router();

auth.post("/login", authController.login);
auth.get("/logout", authController.logout);
auth.get("/refresh", authController.checkRefreshToken);

export default auth;

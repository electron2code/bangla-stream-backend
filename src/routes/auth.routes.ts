import { Router } from "express";
import { signup, login, logout } from "../controllers/auth.controllers.ts";

const router = Router();

// routes
router.route("/auth/signup").post(signup);
router.route("/auth/login").post(login);
router.route("/auth/logout").post(logout);


export default router;
import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { register, login, getProfile, updateProfile } from "../controllers/authController.js";

const router = Router();
router.post("/register", register);
router.post("/login", login);
router.route("/profile").get(protect, getProfile).put(protect, updateProfile);
export default router;

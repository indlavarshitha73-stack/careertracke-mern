import { Router } from "express";
import {
  createApplication, getApplications, getApplicationById,
  updateApplication, deleteApplication, getStats
} from "../controllers/applicationController.js";

const router = Router();
router.get("/stats/summary", getStats);
router.route("/").get(getApplications).post(createApplication);
router.route("/:id").get(getApplicationById).put(updateApplication).delete(deleteApplication);
export default router;

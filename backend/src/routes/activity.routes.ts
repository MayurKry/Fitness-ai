import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import * as ActivityController from "../controllers/activity.controller";

const router = Router();

router.post("/log", authenticate, ActivityController.logActivity);
router.get("/history", authenticate, ActivityController.getHistory);

export default router;

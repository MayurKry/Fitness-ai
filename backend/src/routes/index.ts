import { Router } from "express";
import userRoutes from "./user.routes";
import adminRoutes from "./admin.routes";
import authRoutes from "./auth.routes";

import nutritionRoutes from "./nutrition.routes";

import activityRoutes from "./activity.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/admins", adminRoutes);
router.use("/nutrition", nutritionRoutes);
router.use("/activity", activityRoutes);

export default router;

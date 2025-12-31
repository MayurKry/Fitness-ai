import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import * as UserController from "../controllers/user.controller";

const router = Router();

router.get("/profile", authenticate, UserController.getProfile);
router.put("/goals", authenticate, UserController.updateGoals);

export default router;

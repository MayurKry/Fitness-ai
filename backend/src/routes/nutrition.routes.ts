import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import * as NutritionController from "../controllers/nutrition.controller";

const router = Router();

router.post("/log", authenticate, NutritionController.logFood);
router.get("/history", authenticate, NutritionController.getHistory);
router.post("/scan", authenticate, NutritionController.scanFood);

export default router;

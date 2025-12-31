import { controllerHandler } from "../utils/controllerHandler";
import { NutritionService } from "../services/nutrition.service";

export const logFood = controllerHandler(
    async (req) => NutritionService.logFood(req),
    { statusCode: 201, message: "Food logged successfully" }
);

export const getHistory = controllerHandler(
    async (req) => NutritionService.getHistory(req),
    { statusCode: 200, message: "Food history retrieved successfully" }
);

export const scanFood = controllerHandler(
    async (req) => NutritionService.scanFood(req),
    { statusCode: 200, message: "Food analyzed successfully" }
);

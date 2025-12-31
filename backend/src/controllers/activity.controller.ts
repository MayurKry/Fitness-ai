import { controllerHandler } from "../utils/controllerHandler";
import { ActivityService } from "../services/activity.service";

export const logActivity = controllerHandler(
    async (req) => ActivityService.logActivity(req),
    { statusCode: 201, message: "Activity logged successfully" }
);

export const getHistory = controllerHandler(
    async (req) => ActivityService.getHistory(req),
    { statusCode: 200, message: "Activity history retrieved successfully" }
);

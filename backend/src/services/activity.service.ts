import { Request } from "express";
import { ActivityLog } from "../models/activityLog.model";
import { ApiError } from "../utils/ApiError";

export const ActivityService = {
    async logActivity(req: Request) {
        const userId = (req as any).user?.id;
        const { activityName, duration, caloriesBurned, date } = req.body;

        if (!userId) {
            throw new ApiError(401, "Unauthorized");
        }

        if (!activityName || !duration || !caloriesBurned) {
            throw new ApiError(400, "Activity name, duration, and calories burned are required");
        }

        const log = await ActivityLog.create({
            userId,
            activityName,
            duration,
            caloriesBurned,
            date: date || new Date(),
        });

        return log;
    },

    async getHistory(req: Request) {
        const userId = (req as any).user?.id;
        if (!userId) throw new ApiError(401, "Unauthorized");

        const history = await ActivityLog.find({ userId }).sort({ date: -1 });
        return history;
    },
};

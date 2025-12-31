import { Request } from "express";
import { UserModel } from "../models/user.model";
import { ApiError } from "../utils/ApiError";

export const UserService = {
  async getProfile(req: Request) {
    const userId = (req as any).user?.id;
    if (!userId) throw new ApiError(401, "Unauthorized");

    const user = await UserModel.findById(userId).select("-password -refreshToken");
    if (!user) throw new ApiError(404, "User not found");

    return user;
  },

  async updateGoals(req: Request) {
    const userId = (req as any).user?.id;
    if (!userId) throw new ApiError(401, "Unauthorized");

    const { weight, height, age, gender, activityLevel, goal, dietaryPreferences, dailyGoals } = req.body;

    const user = await UserModel.findByIdAndUpdate(
      userId,
      {
        weight,
        height,
        age,
        gender,
        activityLevel,
        goal,
        dietaryPreferences,
        dailyGoals
      },
      { new: true, runValidators: true }
    ).select("-password -refreshToken");

    if (!user) throw new ApiError(404, "User not found");

    return user;
  },
};

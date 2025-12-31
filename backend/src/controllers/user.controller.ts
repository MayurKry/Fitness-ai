import { controllerHandler } from "../utils/controllerHandler";
import { UserService } from "../services/user.service";

export const getProfile = controllerHandler(
  async (req) => UserService.getProfile(req),
  { statusCode: 200, message: "User profile retrieved successfully" }
);

export const updateGoals = controllerHandler(
  async (req) => UserService.updateGoals(req),
  { statusCode: 200, message: "User goals updated successfully" }
);

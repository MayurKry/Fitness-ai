import axiosInstance from "./axiosInstance";
import { type User } from "@/types/user.types";

export const UserApi = {
    async getProfile() {
        const response = await axiosInstance.get("/users/profile");
        return response.data.data;
    },

    async updateGoals(data: Partial<User>) {
        const response = await axiosInstance.put("/users/goals", data);
        return response.data.data;
    }
};

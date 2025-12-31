import axiosInstance from "./axiosInstance";

export interface ActivityLog {
    _id?: string;
    activityName: string;
    duration: number;
    caloriesBurned: number;
    date: Date;
}

export const ActivityApi = {
    async logActivity(data: Partial<ActivityLog>) {
        const response = await axiosInstance.post("/activity/log", data);
        return response.data.data;
    },

    async getHistory() {
        const response = await axiosInstance.get("/activity/history");
        return response.data.data;
    }
};
